import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { BODY_REGIONS, BOTHERS, COMFORTS, FEELINGS, SCALE, type Selections } from "@/data/options";
import { buildTemplateMessage, validateMessage } from "./message";

export const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";

export function liveAiConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

export interface ComposeResult {
  /** "ai" only when the model's text passed every validation check. */
  source: "ai" | "template";
  message: string;
  /** Why the template was used (shown to the adult reviewer). */
  reason?: string;
  /** The deterministic version, always returned so adults can compare. */
  template: string;
}

const SYSTEM_PROMPT = `You help a child turn picture choices into a short message for their parent, carer or clinician during a medical visit.

Rules — follow all of them:
- Write in the first person, as the child ("I feel…", "My … feels uncomfortable"), in short, simple sentences a young child could understand.
- Use ONLY the choices listed. Keep every chosen item. Do not add any feeling, body part, symptom, cause, severity, timing, number or wish that was not chosen.
- Say "uncomfortable", never "pain", "hurt" or "ache".
- If a question was skipped or answered "not sure", say so plainly (e.g. "I chose to skip the question about my body." / "I'm not sure how I feel.").
- If a discomfort number was chosen, state it exactly as "N out of 5" and do not explain or interpret it.
- No medical advice, no diagnosis, no guesses about why, no instructions to the reader.
- Keep it under 70 words. Plain text only.`;

const OutputSchema = z.object({
  message: z.string().describe("The child's first-person message"),
});

function describeForModel(s: Selections): string {
  const feelings =
    s.feelings.state === "skipped" ? "SKIPPED" : s.feelings.state === "not-sure" ? "NOT SURE" : FEELINGS.filter((f) => s.feelings.ids.includes(f.id)).map((f) => f.word).join(", ") || "none chosen";
  const body =
    s.body.state === "skipped"
      ? "SKIPPED"
      : s.body.state === "not-sure"
        ? "NOT SURE"
        : s.body.state === "none"
          ? "NO PART FEELS UNCOMFORTABLE"
          : BODY_REGIONS.filter((r) => s.body.ids.includes(r.id)).map((r) => r.noun).join(", ") || "none chosen";
  const scale = s.body.scale !== null ? `${s.body.scale} out of 5 ("${SCALE.find((x) => x.value === s.body.scale)?.label}")` : "not chosen";
  const helps =
    s.comforts.state === "skipped" ? "SKIPPED" : s.comforts.state === "not-sure" ? "NOT SURE" : COMFORTS.filter((c) => s.comforts.ids.includes(c.id)).map((c) => c.phrase).join("; ") || "none chosen";
  const bothers = s.comforts.state !== "answered" ? "(see above)" : BOTHERS.filter((b) => s.comforts.bothers.includes(b.id)).map((b) => b.phrase).join("; ") || "none chosen";
  return [
    `Feelings: ${feelings}`,
    `Body areas that feel uncomfortable: ${body}`,
    `How much (optional scale): ${scale}`,
    `Things that would help (I would like…): ${helps}`,
    `Things that bother me: ${bothers}`,
  ].join("\n");
}

let client: Anthropic | null = null;

export async function composeMessage(s: Selections): Promise<ComposeResult> {
  const template = buildTemplateMessage(s);
  if (!liveAiConfigured()) {
    return { source: "template", message: template, template, reason: "Demo mode: no AI service is connected, so this message was made directly from the choices." };
  }

  client ??= new Anthropic({ timeout: 30_000, maxRetries: 1 });
  try {
    const response = await client.beta.messages.parse({
      model: MODEL,
      max_tokens: 2000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low", format: betaZodOutputFormat(OutputSchema) },
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: `The child's choices (from fixed picture lists):\n${describeForModel(s)}` }],
    });
    if (response.stop_reason === "refusal" || !response.parsed_output) {
      return { source: "template", message: template, template, reason: "The AI service didn't return a usable message, so this was made directly from the choices." };
    }
    const candidate = response.parsed_output.message.trim();
    const check = validateMessage(candidate, s);
    if (!check.ok) {
      return {
        source: "template",
        message: template,
        template,
        reason: `The AI draft was set aside because it didn't match the choices exactly (${check.problems.slice(0, 2).join("; ")}). This message was made directly from the choices.`,
      };
    }
    return { source: "ai", message: candidate, template };
  } catch (error) {
    const status = error instanceof Anthropic.APIError ? ` (${error.status ?? "network"})` : "";
    console.error(`LittleVoices AI call failed${status}`);
    return { source: "template", message: template, template, reason: "The AI service couldn't be reached, so this message was made directly from the choices." };
  }
}
