/** Any service with an OpenAI-style API works; Groq has a free plan. */
function aiSettings() {
  const key = (process.env.AI_API_KEY || process.env.GROQ_API_KEY)?.trim();
  if (!key) return null;
  return {
    key,
    url: (process.env.AI_BASE_URL ?? "https://api.groq.com/openai/v1").replace(/\/$/, ""),
    // Free limits are counted per model, so the next one takes over when one runs out.
    models: (process.env.AI_MODELS ?? "openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b")
      .split(",")
      .map((model) => model.trim())
      .filter(Boolean),
  };
}

export function isAiConfigured() {
  return aiSettings() !== null;
}

export type AiCheck = { model: string; ok: boolean; status: number | null; ms: number };

/** Asks every model for one word. For the admin page: says which of them answer and why the others don't. */
export async function checkAi(): Promise<AiCheck[] | null> {
  const settings = aiSettings();
  if (!settings) return null;
  return Promise.all(
    settings.models.map(async (model) => {
      const started = Date.now();
      const response = await fetch(`${settings.url}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${settings.key}` },
        body: JSON.stringify({
          model,
          messages: [{ role: "user", content: "Reply with the word: ready" }],
          max_completion_tokens: 200,
        }),
        signal: AbortSignal.timeout(20_000),
      }).catch(() => null);
      return { model, ok: Boolean(response?.ok), status: response?.status ?? null, ms: Date.now() - started };
    }),
  );
}

/** A strict JSON schema: every property is required and nothing else is allowed. */
export const jsonObject = (properties: Record<string, unknown>) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});

/** Returns null when no AI is set up or none of the models gave a usable answer. */
export async function askAi<T>(request: {
  name: string;
  system: string;
  user: string;
  schema: ReturnType<typeof jsonObject>;
  parse: (answer: unknown) => T;
  maxTokens: number;
  timeout?: number;
}): Promise<T | null> {
  const settings = aiSettings();
  if (!settings) return null;
  for (const model of settings.models) {
    try {
      const response = await fetch(`${settings.url}/chat/completions`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${settings.key}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: request.system },
            { role: "user", content: request.user },
          ],
          temperature: 0.2,
          max_completion_tokens: request.maxTokens,
          response_format: {
            type: "json_schema",
            json_schema: { name: request.name, strict: true, schema: request.schema },
          },
        }),
        signal: AbortSignal.timeout(request.timeout ?? 22_000),
      });
      if (!response.ok) throw new Error(`${model}: ${response.status}`);
      const data = await response.json();
      return request.parse(JSON.parse(data.choices[0].message.content));
    } catch (error) {
      console.error(`ai ${request.name}:`, error instanceof Error ? error.message : "failed");
    }
  }
  return null;
}
