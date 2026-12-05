import { BODY_REGIONS, BOTHERS, COMFORTS, FEELINGS, SCALE, type Selections } from "@/data/options";

/**
 * Pure message logic shared by the server (AI validation) and the browser
 * (offline / no-AI fallback). Nothing here calls a network service.
 */

export function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Keep only IDs that exist in our fixed lists (in list order, no duplicates). */
export function sanitizeSelections(input: unknown): Selections | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, Record<string, unknown>>;
  const pickIds = <T extends { id: string }>(list: T[], value: unknown): string[] => {
    const wanted = new Set(Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : []);
    return list.filter((o) => wanted.has(o.id)).map((o) => o.id);
  };
  const pickState = <S extends string>(value: unknown, allowed: readonly S[], fallback: S): S =>
    typeof value === "string" && (allowed as readonly string[]).includes(value) ? (value as S) : fallback;

  const feelingsState = pickState(raw.feelings?.state, ["answered", "not-sure", "skipped"] as const, "answered");
  const bodyState = pickState(raw.body?.state, ["answered", "not-sure", "skipped", "none"] as const, "answered");
  const comfortState = pickState(raw.comforts?.state, ["answered", "not-sure", "skipped"] as const, "answered");
  const scaleRaw = raw.body?.scale;
  const bodyIds = bodyState === "answered" ? pickIds(BODY_REGIONS, raw.body?.ids) : [];
  const scale = bodyIds.length > 0 && typeof scaleRaw === "number" && SCALE.some((s) => s.value === scaleRaw) ? scaleRaw : null;

  return {
    feelings: { state: feelingsState, ids: feelingsState === "answered" ? (pickIds(FEELINGS, raw.feelings?.ids) as Selections["feelings"]["ids"]) : [] },
    body: { state: bodyState, ids: bodyIds, scale },
    comforts: {
      state: comfortState,
      ids: comfortState === "answered" ? pickIds(COMFORTS, raw.comforts?.ids) : [],
      bothers: comfortState === "answered" ? pickIds(BOTHERS, raw.comforts?.bothers) : [],
    },
  };
}

/** True when the child has said anything at all (including "not sure" / "skip"). */
export function hasAnyAnswer(s: Selections): boolean {
  return (
    s.feelings.ids.length > 0 ||
    s.feelings.state !== "answered" ||
    s.body.ids.length > 0 ||
    s.body.state !== "answered" ||
    s.comforts.ids.length > 0 ||
    s.comforts.bothers.length > 0 ||
    s.comforts.state !== "answered"
  );
}

/**
 * Deterministic first-person message built only from the selections.
 * Example: nervous + tummy + loud noises + parent nearby →
 * "I feel nervous. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent to stay nearby."
 */
export function buildTemplateMessage(s: Selections): string {
  const sentences: string[] = [];

  // Feelings
  if (s.feelings.state === "skipped") sentences.push("I chose to skip the question about my feelings.");
  else if (s.feelings.state === "not-sure") sentences.push("I'm not sure how I feel.");
  else if (s.feelings.ids.length > 0) {
    const words = FEELINGS.filter((f) => s.feelings.ids.includes(f.id)).map((f) => f.word);
    sentences.push(`I feel ${joinList(words)}.`);
  }

  // Body
  if (s.body.state === "skipped") sentences.push("I chose to skip the question about my body.");
  else if (s.body.state === "not-sure") sentences.push("I'm not sure if any part of my body feels uncomfortable.");
  else if (s.body.state === "none") sentences.push("No part of my body feels uncomfortable right now.");
  else if (s.body.ids.length > 0) {
    const regions = BODY_REGIONS.filter((r) => s.body.ids.includes(r.id));
    const plural = regions.length > 1 || regions[0].plural;
    sentences.push(`My ${joinList(regions.map((r) => r.noun))} ${plural ? "feel" : "feels"} uncomfortable.`);
    if (s.body.scale !== null) {
      const label = SCALE.find((x) => x.value === s.body.scale)?.label.toLowerCase();
      sentences.push(`When asked how much, I chose ${s.body.scale} out of 5 ("${label}").`);
    }
  }

  // Comforts and things that bother me
  if (s.comforts.state === "skipped") sentences.push("I chose to skip the question about what helps me.");
  else if (s.comforts.state === "not-sure") sentences.push("I'm not sure what would help me feel better.");
  else {
    const bothers = BOTHERS.filter((b) => s.comforts.bothers.includes(b.id));
    const wants = COMFORTS.filter((c) => s.comforts.ids.includes(c.id)).map((c) => c.phrase);
    const botherClause = bothers.length
      ? `${capitalize(joinList(bothers.map((b) => b.phrase)))} ${bothers.length > 1 || bothers[0].plural ? "bother" : "bothers"} me`
      : "";
    const wantClause = wants.length ? `I would like ${joinList(wants)}` : "";
    if (botherClause && wantClause) sentences.push(`${botherClause}, and ${wantClause}.`);
    else if (botherClause) sentences.push(`${botherClause}.`);
    else if (wantClause) sentences.push(`${wantClause}.`);
  }

  return sentences.join(" ");
}

export interface ValidationResult {
  ok: boolean;
  problems: string[];
}

/** Words that would add medical meaning, severity, timing or advice the child never chose. */
const FORBIDDEN: [RegExp, string][] = [
  [/\b(diagnos\w*|disease|illness|infection|virus|flu|condition|syndrome|disorder|injur\w*|broken|fracture\w*)\b/i, "medical/diagnostic language"],
  [/\b(pain\w*|hurts?|hurting|ache\w*|sore|throb\w*|sharp|burning|stabbing)\b/i, "pain words the child didn't choose"],
  [/\b(severe\w*|terribl\w*|awful|worst|unbearable|extreme\w*|mild\w*|moderate\w*)\b/i, "severity the child didn't choose"],
  [/\b(since|yesterday|today|tonight|last night|this morning|days?|weeks?|hours?|minutes?|always|often|sometimes|constant\w*|all the time|started|began)\b/i, "timing the child didn't choose"],
  [/\b(medicine|medication|treatment|treat|dose|pills?|surgery|operation|should|must|need to see|emergency)\b/i, "advice or treatment"],
  [/\b(sick|ill|unwell|nause\w*|vomit\w*|fever|dizzy|itch\w*)\b/i, "symptoms the child didn't choose"],
];

function vocabularyHits(text: string, terms: string[]): boolean {
  const t = text.toLowerCase();
  return terms.some((term) => new RegExp(`\\b${term.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(t));
}

/**
 * Checks that an AI-written message keeps the child's exact meaning:
 * every chosen item appears, nothing unchosen appears, no added medical meaning.
 */
export function validateMessage(message: string, s: Selections): ValidationResult {
  const problems: string[] = [];
  const text = message.trim();
  if (!text) return { ok: false, problems: ["empty message"] };
  if (text.length > buildTemplateMessage(s).length * 2 + 160) problems.push("message is much longer than the choices");

  // Remove the scale statement before scanning (it legitimately contains numbers).
  let scan = text;
  if (s.body.scale !== null) {
    const re = new RegExp(`\\b${s.body.scale}\\s*(out of|/)\\s*5\\b`, "i");
    if (!re.test(scan)) problems.push("discomfort scale number missing");
    scan = scan.replace(re, " ");
    const label = SCALE.find((x) => x.value === s.body.scale)!.label.toLowerCase();
    scan = scan.toLowerCase().replace(label, " ");
  }
  if (/\d/.test(scan)) problems.push("numbers the child didn't choose");

  for (const [re, why] of FORBIDDEN) if (re.test(scan)) problems.push(why);

  // Feelings: chosen ones present, unchosen ones absent.
  for (const f of FEELINGS) {
    const chosen = s.feelings.ids.includes(f.id);
    const present = vocabularyHits(scan, [f.word, f.label]);
    if (chosen && !present) problems.push(`missing feeling "${f.word}"`);
    if (!chosen && present) problems.push(`added feeling "${f.word}"`);
  }

  // Body: chosen regions present; unchosen regions absent (after removing chosen nouns).
  let bodyScan = scan.toLowerCase();
  for (const r of BODY_REGIONS.filter((r) => s.body.ids.includes(r.id))) {
    const terms = r.id === "tummy" ? ["stomach", "tummy"] : [r.noun];
    if (!vocabularyHits(bodyScan, terms)) problems.push(`missing body area "${r.noun}"`);
    for (const t of terms) bodyScan = bodyScan.split(t).join(" ");
  }
  for (const r of BODY_REGIONS.filter((r) => !s.body.ids.includes(r.id))) {
    const terms = r.id === "tummy" ? ["stomach", "tummy", "belly"] : r.id === "mouth" ? ["mouth", "teeth", "tooth"] : [r.noun];
    // "back" alone is fine in phrases like "come back"; only check full region nouns.
    if (vocabularyHits(bodyScan, terms)) problems.push(`added body area "${r.noun}"`);
  }

  // Comforts and bothers
  for (const c of COMFORTS) {
    const chosen = s.comforts.ids.includes(c.id);
    if (chosen && !vocabularyHits(scan, c.keyTerms)) problems.push(`missing comfort "${c.label}"`);
  }
  for (const b of BOTHERS) {
    const chosen = s.comforts.bothers.includes(b.id);
    const present = vocabularyHits(scan, b.keyTerms);
    if (chosen && !present) problems.push(`missing "${b.label}"`);
    if (!chosen && present) problems.push(`added "${b.label}"`);
  }
  // Unchosen comforts with distinctive words
  for (const [id, term] of [["parent-nearby", "parent"], ["carer-nearby", "carer"], ["quiet-room", "quiet"], ["hold-hand", "hand"], ["comfort-object", "blanket"]] as const) {
    if (!s.comforts.ids.includes(id) && !(id === "hold-hand" && s.body.ids.includes("hands")) && vocabularyHits(scan, [term])) problems.push(`added comfort "${term}"`);
  }

  // Skips and "not sure" must be stated, not silently dropped.
  const states = [s.feelings.state, s.body.state, s.comforts.state];
  if (states.includes("skipped") && !/skip|chose not to/i.test(text)) problems.push("skipped question not mentioned");
  if (states.includes("not-sure") && !/not sure/i.test(text)) problems.push('"not sure" not mentioned');
  if (s.body.state === "none" && !/\b(no part|nothing|not uncomfortable|doesn't feel uncomfortable|feels? (fine|okay|ok))\b/i.test(text)) problems.push('"no discomfort" not stated');

  // First person
  if (!/\b(I|my|me)\b/.test(text)) problems.push("not written in first person");

  return { ok: problems.length === 0, problems };
}

/** Plain-text export used for copy and download. */
export function exportText(message: string, s: Selections, source: string, custom: string): string {
  const lines = [
    "LittleVoices — a message from me",
    "",
    message.trim(),
    custom.trim() ? `\nIn my own words: ${custom.trim()}` : "",
    "",
    "What I chose:",
    ...describeSelections(s).map((l) => `• ${l.title}: ${l.value}`),
    "",
    `Message source: ${source}. Reviewed by the child and an adult before sharing.`,
    "LittleVoices is a communication aid. It does not diagnose or give medical advice.",
  ];
  return lines.filter((l, i) => !(l === "" && lines[i - 1] === "")).join("\n");
}

/** Human-readable list of exactly what was (and wasn't) chosen. */
export function describeSelections(s: Selections): { title: string; value: string }[] {
  const feelings =
    s.feelings.state === "skipped"
      ? "Skipped"
      : s.feelings.state === "not-sure"
        ? "Not sure"
        : s.feelings.ids.length
          ? FEELINGS.filter((f) => s.feelings.ids.includes(f.id)).map((f) => f.label).join(", ")
          : "Nothing chosen";
  const body =
    s.body.state === "skipped"
      ? "Skipped"
      : s.body.state === "not-sure"
        ? "Not sure"
        : s.body.state === "none"
          ? "Nothing feels uncomfortable"
          : s.body.ids.length
            ? BODY_REGIONS.filter((r) => s.body.ids.includes(r.id)).map((r) => r.label).join(", ")
            : "Nothing chosen";
  const scale = s.body.scale !== null ? `${s.body.scale} of 5 — "${SCALE.find((x) => x.value === s.body.scale)?.label}" (not interpreted)` : "Not chosen";
  const comforts =
    s.comforts.state === "skipped"
      ? "Skipped"
      : s.comforts.state === "not-sure"
        ? "Not sure"
        : s.comforts.ids.length
          ? COMFORTS.filter((c) => s.comforts.ids.includes(c.id)).map((c) => c.label).join(", ")
          : "Nothing chosen";
  const bothers =
    s.comforts.state !== "answered"
      ? s.comforts.state === "skipped"
        ? "Skipped"
        : "Not sure"
      : s.comforts.bothers.length
        ? BOTHERS.filter((b) => s.comforts.bothers.includes(b.id)).map((b) => b.label).join(", ")
        : "Nothing chosen";
  return [
    { title: "My feelings", value: feelings },
    { title: "Where my body feels uncomfortable", value: body },
    { title: "How much (optional)", value: scale },
    { title: "What helps me", value: comforts },
    { title: "What bothers me", value: bothers },
  ];
}
