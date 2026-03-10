import Anthropic from "@anthropic-ai/sdk";
import {
  buildCriticMessage,
  buildDreamerMessage,
  buildRealistMessage,
  AGENT_PROMPTS,
} from "@/lib/agents";
import { AgentRole, BrainstormEvent } from "@/lib/types";

const client = new Anthropic();

function encodeSSE(event: BrainstormEvent): Uint8Array {
  const data = JSON.stringify(event);
  return new TextEncoder().encode(`data: ${data}\n\n`);
}

async function callAgent(
  role: AgentRole,
  userMessage: string,
  round: number,
  controller: ReadableStreamDefaultController<Uint8Array>
): Promise<string> {
  controller.enqueue(encodeSSE({ type: "agent_start", round, role }));

  const stream = await client.messages.stream({
    model: "claude-opus-4-6",
    max_tokens: 1500,
    system: AGENT_PROMPTS[role],
    messages: [{ role: "user", content: userMessage }],
  });

  let fullText = "";
  for await (const event of stream) {
    if (
      event.type === "content_block_delta" &&
      event.delta.type === "text_delta"
    ) {
      const delta = event.delta.text;
      fullText += delta;
      controller.enqueue(encodeSSE({ type: "agent_delta", round, role, delta }));
    }
  }

  controller.enqueue(
    encodeSSE({ type: "agent_complete", round, role, fullText })
  );
  return fullText;
}

export async function POST(request: Request) {
  const body = await request.json();
  const theme: string = body.theme ?? "";
  const iterations: number = Math.min(Math.max(Number(body.iterations) || 3, 1), 5);

  if (!theme.trim()) {
    return new Response(JSON.stringify({ error: "テーマを入力してください" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        let previousRealistOutput = "";

        for (let round = 1; round <= iterations; round++) {
          controller.enqueue(
            encodeSSE({ type: "round_start", round, totalRounds: iterations })
          );

          const dreamerOutput = await callAgent(
            "dreamer",
            buildDreamerMessage(theme, previousRealistOutput || undefined),
            round,
            controller
          );

          const criticOutput = await callAgent(
            "critic",
            buildCriticMessage(dreamerOutput),
            round,
            controller
          );

          const realistOutput = await callAgent(
            "realist",
            buildRealistMessage(dreamerOutput, criticOutput),
            round,
            controller
          );

          previousRealistOutput = realistOutput;
        }

        controller.enqueue(encodeSSE({ type: "session_complete" }));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "予期しないエラーが発生しました";
        controller.enqueue(encodeSSE({ type: "error", message }));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
