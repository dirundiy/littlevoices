import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EMPTY_SELECTIONS, type Selections } from "@/data/options";
import { buildTemplateMessage, describeSelections, exportText, hasAnyAnswer, sanitizeSelections, validateMessage } from "@/lib/message";
import { rateLimit } from "@/lib/rateLimit";

const demo: Selections = {
  feelings: { state: "answered", ids: ["nervous"] },
  body: { state: "answered", ids: ["tummy"], scale: null },
  comforts: { state: "answered", ids: ["parent-nearby"], bothers: ["loud-noises"] },
};

const DEMO_MESSAGE = "I feel nervous. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent to stay nearby.";

describe("template message", () => {
  it("matches the brief's example exactly", () => {
    expect(buildTemplateMessage(demo)).toBe(DEMO_MESSAGE);
  });
  it("never adds severity or timing when no scale is chosen", () => {
    expect(buildTemplateMessage(demo)).not.toMatch(/out of|very|since|day/i);
  });
  it("handles multiple choices with correct grammar", () => {
    const s: Selections = {
      feelings: { state: "answered", ids: ["nervous", "tired", "scared"] },
      body: { state: "answered", ids: ["head", "eyes"], scale: 3 },
      comforts: { state: "answered", ids: ["quiet-room", "take-break"], bothers: ["waiting"] },
    };
    expect(buildTemplateMessage(s)).toBe(
      'I feel nervous, scared and tired. My head and eyes feel uncomfortable. When asked how much, I chose 3 out of 5 ("some"). Waiting a long time bothers me, and I would like a quiet room and to take a break.',
    );
  });
  it("states skipped, not sure and no-discomfort answers explicitly", () => {
    const s: Selections = {
      feelings: { state: "not-sure", ids: [] },
      body: { state: "none", ids: [], scale: null },
      comforts: { state: "skipped", ids: [], bothers: [] },
    };
    expect(buildTemplateMessage(s)).toBe(
      "I'm not sure how I feel. No part of my body feels uncomfortable right now. I chose to skip the question about what helps me.",
    );
  });
  it("produces an empty message when nothing is chosen", () => {
    expect(buildTemplateMessage(EMPTY_SELECTIONS)).toBe("");
    expect(hasAnyAnswer(EMPTY_SELECTIONS)).toBe(false);
  });
});

describe("validation of AI-written messages", () => {
  it("accepts the template itself and close paraphrases", () => {
    expect(validateMessage(DEMO_MESSAGE, demo).ok).toBe(true);
    expect(validateMessage("I'm feeling nervous. My tummy feels uncomfortable. Loud noises bother me, and I'd like my parent to stay close.", demo).ok).toBe(true);
  });
  it.each([
    ["My stomach really hurts and I feel nervous. Loud noises bother me; I want my parent nearby.", "pain"],
    ["I feel nervous and scared. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent nearby.", "added feeling"],
    ["I feel nervous. My stomach and head feel uncomfortable. Loud noises bother me, and I would like my parent nearby.", "added body area"],
    ["I feel nervous. My stomach has felt uncomfortable since yesterday. Loud noises bother me, and I would like my parent nearby.", "timing"],
    ["I feel nervous. My stomach feels uncomfortable, maybe a stomach virus. Loud noises bother me, and I would like my parent nearby.", "medical"],
    ["I feel nervous. My stomach feels uncomfortable. I would like my parent nearby.", "missing"],
    ["I feel nervous. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent nearby. I should take medicine.", "advice"],
  ])("rejects: %s", (msg, problem) => {
    const r = validateMessage(msg, demo);
    expect(r.ok).toBe(false);
    expect(r.problems.join("; ")).toMatch(new RegExp(problem.split(" ")[0], "i"));
  });
  it("requires the chosen scale number and no other numbers", () => {
    const s: Selections = { ...demo, body: { state: "answered", ids: ["tummy"], scale: 2 } };
    expect(validateMessage(`${DEMO_MESSAGE} I chose 2 out of 5 for how much.`, s).ok).toBe(true);
    expect(validateMessage(DEMO_MESSAGE, s).ok).toBe(false);
    expect(validateMessage(`${DEMO_MESSAGE} I chose 4 out of 5.`, s).ok).toBe(false);
  });
  it("requires skipped and not-sure answers to be mentioned", () => {
    const s: Selections = { feelings: { state: "skipped", ids: [] }, body: { state: "not-sure", ids: [], scale: null }, comforts: { state: "answered", ids: ["take-break"], bothers: [] } };
    expect(validateMessage("I would like to take a break.", s).ok).toBe(false);
    expect(validateMessage(buildTemplateMessage(s), s).ok).toBe(true);
  });
});

describe("sanitizing input from the browser", () => {
  it("drops unknown IDs, free text and invalid scales", () => {
    const s = sanitizeSelections({
      feelings: { state: "answered", ids: ["nervous", "my name is Sam", 42] },
      body: { state: "answered", ids: ["tummy", "liver"], scale: 9 },
      comforts: { state: "answered", ids: ["parent-nearby", "<script>"], bothers: ["loud-noises", "x"] },
      extra: "ignored",
    });
    expect(s).toEqual({ ...demo });
  });
  it("clears IDs when a question was skipped and ignores scale without body areas", () => {
    const s = sanitizeSelections({ feelings: { state: "skipped", ids: ["happy"] }, body: { state: "answered", ids: [], scale: 3 }, comforts: { state: "bogus" } });
    expect(s?.feelings).toEqual({ state: "skipped", ids: [] });
    expect(s?.body.scale).toBeNull();
    expect(s?.comforts.state).toBe("answered");
  });
  it("rejects non-objects", () => {
    expect(sanitizeSelections(null)).toBeNull();
    expect(sanitizeSelections("hello")).toBeNull();
  });
});

describe("summaries and export", () => {
  it("lists exactly what was and wasn't chosen", () => {
    const d = describeSelections(demo);
    expect(d.find((x) => x.title === "My feelings")?.value).toBe("Nervous");
    expect(d.find((x) => x.title.startsWith("How much"))?.value).toBe("Not chosen");
  });
  it("export includes message, custom words, source and disclaimer", () => {
    const t = exportText(DEMO_MESSAGE, demo, "Made from my choices (no AI)", "I like dinosaurs");
    expect(t).toContain(DEMO_MESSAGE);
    expect(t).toContain("In my own words: I like dinosaurs");
    expect(t).toContain("does not diagnose");
  });
});

describe("rate limiting", () => {
  it("blocks after the limit and recovers", () => {
    const k = `t-${Math.random()}`;
    for (let i = 0; i < 2; i++) expect(rateLimit(k, 2, 1000, 0).ok).toBe(true);
    expect(rateLimit(k, 2, 1000, 1).ok).toBe(false);
    expect(rateLimit(k, 2, 1000, 2000).ok).toBe(true);
  });
});

describe("message service without an API key (demo mode)", () => {
  const saved = process.env.ANTHROPIC_API_KEY;
  beforeEach(() => {
    delete process.env.ANTHROPIC_API_KEY;
    vi.resetModules();
  });
  afterEach(() => {
    if (saved) process.env.ANTHROPIC_API_KEY = saved;
  });
  it("returns the template, clearly labelled as not AI", async () => {
    const { composeMessage } = await import("@/lib/ai");
    const r = await composeMessage(demo);
    expect(r.source).toBe("template");
    expect(r.reason).toMatch(/demo/i);
    expect(r.message).toBe(DEMO_MESSAGE);
  });
});
