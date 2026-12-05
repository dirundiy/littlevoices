"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FeelingFace, LogoFlower } from "@/components/art/Decor";
import { CHARACTERS, Character, characterById, type CharacterId } from "@/components/characters/Characters";
import { BodyMap } from "@/components/journey/BodyMap";
import { MiniIcon } from "@/components/journey/MiniIcon";
import { BODY_REGIONS, BOTHERS, COMFORTS, EMPTY_SELECTIONS, FEELINGS, SCALE, type BodyView, type FaceKind, type Selections } from "@/data/options";
import { buildTemplateMessage, describeSelections, exportText, hasAnyAnswer } from "@/lib/message";

type Reading = "simple" | "more";
const STEPS = ["Start", "Feelings", "Body", "Comforts", "My Message"] as const;

interface MessageResult {
  source: "ai" | "template";
  message: string;
  reason?: string;
  template: string;
  offline?: boolean;
}

type MsgState = { status: "idle" } | { status: "loading" } | { status: "done"; result: MessageResult };

const PROMPTS: Record<number, { simple: string; more: string }> = {
  0: { simple: "Hi! Pick a friend, or go on your own.", more: "Hi there! You can pick a friend to walk with you, or go on your own. Nothing here asks for your name." },
  1: { simple: "How do you feel?", more: "How do you feel right now? Tap every face that fits. It's okay to pick more than one." },
  2: { simple: "Does anywhere feel uncomfortable?", more: "Does any part of your body feel uncomfortable? Tap the picture or use the list." },
  3: { simple: "What helps you?", more: "What would help you feel safe? And is there anything that bothers you?" },
  4: { simple: "Here's your message!", more: "Here's what you chose, and a message you can share with your grown-up or care team." },
};

function toggleIn<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

/* ───────────────────────── small building blocks ───────────────────────── */

function Companion({ id, step, reading }: { id: CharacterId | null; step: number; reading: Reading }) {
  const c = characterById(id);
  const prompt = PROMPTS[step][reading];
  return (
    <div className="flex items-end gap-3">
      {c ? (
        <Character id={c.id} pose={step === 4 ? "wave" : "point"} className="h-28 w-24 shrink-0 sm:h-32 sm:w-28" />
      ) : (
        <LogoFlower className="h-14 w-14 shrink-0" />
      )}
      <div className="relative mb-4 rounded-[22px] rounded-bl-md border-2 border-wood/30 bg-paper px-4 py-3 shadow-[var(--shadow-soft)]">
        {c && <p className="text-xs font-bold uppercase tracking-wide text-wood">{c.name} says</p>}
        <p className={`font-bold text-forest ${reading === "simple" ? "text-2xl" : "text-lg"}`}>{prompt}</p>
      </div>
    </div>
  );
}

function OptionButton({ pressed, onClick, children, className = "" }: { pressed: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={`choice ${className}`}>
      {children}
    </button>
  );
}

function StateButtons({
  state,
  onNotSure,
  onSkip,
  extra,
}: {
  state: string;
  onNotSure: () => void;
  onSkip: () => void;
  extra?: ReactNode;
}) {
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {extra}
      <OptionButton pressed={state === "not-sure"} onClick={onNotSure} className="!min-h-14 !flex-row !px-5">
        <span aria-hidden="true" className="text-xl">🤔</span> I&apos;m not sure
      </OptionButton>
      <OptionButton pressed={state === "skipped"} onClick={onSkip} className="!min-h-14 !flex-row !px-5">
        <span aria-hidden="true" className="text-xl">⏭</span> Skip this question
      </OptionButton>
    </div>
  );
}

/* ───────────────────────────────── main ───────────────────────────────── */

export function Journey() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [companion, setCompanion] = useState<CharacterId | null>(null);
  const [reading, setReading] = useState<Reading>("simple");
  const [sel, setSel] = useState<Selections>(EMPTY_SELECTIONS);
  const [view, setView] = useState<BodyView>("front");
  const [custom, setCustom] = useState("");
  const [msg, setMsg] = useState<MsgState>({ status: "idle" });
  const [text, setText] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [liveAi, setLiveAi] = useState<boolean | null>(null);
  const [status, setStatus] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    fetch("/api/message")
      .then((r) => r.json())
      .then((d: { liveAi: boolean }) => setLiveAi(Boolean(d.liveAi)))
      .catch(() => setLiveAi(false));
    return () => window.speechSynthesis?.cancel();
  }, []);

  // Move focus to the new step's heading so keyboard and screen-reader users know where they are.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === "off" ? "auto" : "smooth" });
  }, [step]);

  // Changing any answer invalidates an already-made message.
  const update = (fn: (s: Selections) => Selections) => {
    setSel(fn);
    setMsg({ status: "idle" });
    setConfirmed(false);
  };

  const go = (n: number) => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setStep(Math.max(0, Math.min(STEPS.length - 1, n)));
  };

  const reset = () => {
    window.speechSynthesis?.cancel();
    setSel(EMPTY_SELECTIONS);
    setCustom("");
    setMsg({ status: "idle" });
    setText("");
    setConfirmed(false);
    setCompanion(null);
    setStep(0);
  };

  /* ── per-step "nothing chosen" handling: Next becomes "Skip" ── */
  const nothingChosen =
    (step === 1 && sel.feelings.state === "answered" && sel.feelings.ids.length === 0) ||
    (step === 2 && sel.body.state === "answered" && sel.body.ids.length === 0) ||
    (step === 3 && sel.comforts.state === "answered" && sel.comforts.ids.length === 0 && sel.comforts.bothers.length === 0 && !custom.trim());

  const next = () => {
    if (nothingChosen) {
      if (step === 1) update((s) => ({ ...s, feelings: { state: "skipped", ids: [] } }));
      if (step === 2) update((s) => ({ ...s, body: { state: "skipped", ids: [], scale: null } }));
      if (step === 3) update((s) => ({ ...s, comforts: { state: "skipped", ids: [], bothers: [] } }));
    }
    go(step + 1);
  };

  /* ── message generation ── */
  async function makeMessage() {
    setMsg({ status: "loading" });
    setConfirmed(false);
    let result: MessageResult;
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selections: sel }), // option IDs only — never the typed words
        signal: AbortSignal.timeout(40_000),
      });
      if (!res.ok) throw new Error(String(res.status));
      result = await res.json();
    } catch {
      const template = buildTemplateMessage(sel);
      result = { source: "template", message: template, template, offline: true, reason: "We couldn't reach the server, so this message was made on this device directly from your choices." };
    }
    setText(result.message);
    setMsg({ status: "done", result });
  }

  const sourceLabel = msg.status === "done" ? (msg.result.source === "ai" ? "AI-written draft, checked against the choices" : "Made directly from the choices (no AI)") : "";
  const edited = msg.status === "done" && text.trim() !== msg.result.message.trim();
  const exportBody = () => exportText(text, sel, `${sourceLabel}${edited ? ", then edited" : ""}`, custom);

  function speak() {
    if (!("speechSynthesis" in window)) {
      setStatus("Read aloud isn't available in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance([text, custom.trim()].filter(Boolean).join(" "));
    u.rate = 0.9;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(exportBody());
      setStatus("Copied! You can paste it into a message or notes.");
    } catch {
      setStatus("Copying didn't work here — try Download or Print instead.");
    }
  }

  function download() {
    const blob = new Blob([exportBody()], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my-littlevoices-message.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setStatus("Downloaded my-littlevoices-message.txt");
  }

  const simple = reading === "simple";
  const big = simple ? "text-xl" : "text-lg";

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-6">
      {/* ── Toolbar: progress + exit ── */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Journey progress">
          <ol className="flex flex-wrap items-center gap-1.5">
            {STEPS.map((label, i) => (
              <li key={label} className="flex items-center gap-1.5">
                <span
                  aria-current={i === step ? "step" : undefined}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-bold ${
                    i === step ? "bg-forest text-paper" : i < step ? "bg-leaf-soft text-forest" : "bg-paper text-bark/70"
                  }`}
                >
                  <span aria-hidden="true">{i < step ? "✿" : i + 1}</span>
                  <span className={i === step ? "" : "hidden sm:inline"}>{label}</span>
                  {i < step && <span className="sr-only"> (done)</span>}
                </span>
                {i < STEPS.length - 1 && <span aria-hidden="true" className="h-0.5 w-3 bg-wood/30" />}
              </li>
            ))}
          </ol>
          <p className="sr-only" aria-live="polite">
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </p>
        </nav>
        <button type="button" onClick={() => setExiting(true)} className="min-h-11 rounded-full border-2 border-wood/40 bg-paper px-4 font-bold text-bark hover:bg-cherry-soft">
          Exit
        </button>
      </div>

      {exiting && (
        <div role="alertdialog" aria-labelledby="exit-title" className="no-print mt-4 flex flex-wrap items-center gap-3 rounded-3xl border-2 border-cherry bg-cherry-soft p-4">
          <p id="exit-title" className="font-bold text-bark">
            Leave now? Your choices will be cleared.
          </p>
          <button
            type="button"
            autoFocus
            className="btn btn-primary !min-h-11"
            onClick={() => {
              reset();
              router.push("/");
            }}
          >
            Yes, leave
          </button>
          <button type="button" className="btn btn-outline !min-h-11" onClick={() => setExiting(false)}>
            Stay
          </button>
        </div>
      )}

      {/* ── Step content ── */}
      <section key={step} aria-labelledby="step-title" className="animate-step-in mt-6">
        <div className="no-print">
          <Companion id={companion} step={step} reading={reading} />
        </div>
        <h1 id="step-title" ref={headingRef} tabIndex={-1} className="no-print mt-2 font-serif text-4xl font-semibold text-forest outline-none sm:text-5xl">
          {step === 0 ? "Let's get ready" : step === 1 ? "My Feelings" : step === 2 ? "My Body" : step === 3 ? "My Comforts" : "My Message"}
        </h1>

        {/* STEP 0 — Start */}
        {step === 0 && (
          <div className="mt-6 space-y-8">
            <fieldset>
              <legend className={`font-bold text-forest ${big}`}>Choose a friend to come with you</legend>
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-5">
                {CHARACTERS.map((c) => (
                  <OptionButton key={c.id} pressed={companion === c.id} onClick={() => setCompanion(companion === c.id ? null : c.id)} className="!py-3">
                    <span className="flex h-28 w-full items-end justify-center rounded-2xl" style={{ background: c.tint }}>
                      <Character id={c.id} pose={companion === c.id ? "wave" : "idle"} className="h-28 w-24" />
                    </span>
                    <span className="text-lg">{c.name}</span>
                    <span className="text-xs font-semibold text-bark">{c.title}</span>
                  </OptionButton>
                ))}
                <OptionButton pressed={companion === null} onClick={() => setCompanion(null)} className="col-span-2 !py-3 sm:col-span-1">
                  <span className="flex h-28 w-full items-center justify-center rounded-2xl bg-sand-soft">
                    <LogoFlower className="h-16 w-16" />
                  </span>
                  <span className="text-lg">No friend</span>
                  <span className="text-xs font-semibold text-bark">just me, thanks</span>
                </OptionButton>
              </div>
              {companion && <p className="mt-3 text-bark">{characterById(companion)?.blurb} {characterById(companion)?.name} is a friend, not a doctor.</p>}
            </fieldset>

            <fieldset>
              <legend className={`font-bold text-forest ${big}`}>How would you like to read?</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <OptionButton pressed={reading === "simple"} onClick={() => setReading("simple")} className="!items-start !text-left">
                  <span className="text-xl">Big pictures, few words</span>
                  <span className="text-sm font-semibold text-bark">Short questions and large labels.</span>
                </OptionButton>
                <OptionButton pressed={reading === "more"} onClick={() => setReading("more")} className="!items-start !text-left">
                  <span className="text-xl">More words</span>
                  <span className="text-sm font-semibold text-bark">Extra explanations under each choice.</span>
                </OptionButton>
              </div>
            </fieldset>

            <div className="rounded-3xl bg-lilac-soft p-5 text-bark">
              <p className="font-bold text-forest">For the grown-up helping</p>
              <p className="mt-1 text-[0.97rem]">
                No names or personal details are needed. Choices stay in this browser tab and disappear when you leave. For the demo, please use
                pretend (fictional) answers. {liveAi ? "When making the message, only the picture choices (not typed words) are sent to an AI service." : "AI is not connected right now, so messages are made directly from the choices."}
              </p>
            </div>
          </div>
        )}

        {/* STEP 1 — Feelings */}
        {step === 1 && (
          <div className="mt-6">
            <p className="sr-only">You can choose more than one feeling.</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {FEELINGS.map((f) => (
                <OptionButton
                  key={f.id}
                  pressed={sel.feelings.ids.includes(f.id)}
                  onClick={() => update((s) => ({ ...s, feelings: { state: "answered", ids: toggleIn<FaceKind>(s.feelings.ids, f.id) } }))}
                >
                  <FeelingFace kind={f.id} className={simple ? "h-24 w-24" : "h-20 w-20"} />
                  <span className={big}>{f.label}</span>
                  {!simple && <span className="text-sm font-semibold text-bark">{f.hint}</span>}
                </OptionButton>
              ))}
            </div>
            <StateButtons
              state={sel.feelings.state}
              onNotSure={() => update((s) => ({ ...s, feelings: { state: s.feelings.state === "not-sure" ? "answered" : "not-sure", ids: [] } }))}
              onSkip={() => update((s) => ({ ...s, feelings: { state: s.feelings.state === "skipped" ? "answered" : "skipped", ids: [] } }))}
            />
          </div>
        )}

        {/* STEP 2 — Body */}
        {step === 2 && (
          <div className="mt-6">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,320px)_1fr]">
              <div className="flex flex-col items-center rounded-[28px] border-2 border-wood/25 bg-paper p-4">
                <div role="group" aria-label="Which side of the body" className="mb-3 inline-flex rounded-full border-2 border-wood/30 bg-white/60 p-1">
                  {(["front", "back"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={view === v}
                      onClick={() => setView(v)}
                      className={`min-h-11 rounded-full px-5 font-bold ${view === v ? "bg-forest text-paper" : "text-forest"}`}
                    >
                      {v === "front" ? "Front view" : "Back view"}
                    </button>
                  ))}
                </div>
                <BodyMap
                  view={view}
                  selected={sel.body.ids}
                  onToggle={(id) => update((s) => ({ ...s, body: { state: "answered", ids: toggleIn(s.body.ids, id), scale: s.body.scale } }))}
                />
                <p className="mt-2 text-center text-sm text-bark">Tap a place to choose it. Tap again to un-choose.</p>
              </div>

              <div>
                <fieldset>
                  <legend className={`font-bold text-forest ${big}`}>Or choose from this list</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {BODY_REGIONS.map((r) => (
                      <OptionButton
                        key={r.id}
                        pressed={sel.body.ids.includes(r.id)}
                        onClick={() => update((s) => ({ ...s, body: { state: "answered", ids: toggleIn(s.body.ids, r.id), scale: s.body.scale } }))}
                        className="!min-h-12 !py-2"
                      >
                        {r.label}
                      </OptionButton>
                    ))}
                  </div>
                </fieldset>

                <StateButtons
                  state={sel.body.state}
                  onNotSure={() => update((s) => ({ ...s, body: { state: s.body.state === "not-sure" ? "answered" : "not-sure", ids: [], scale: null } }))}
                  onSkip={() => update((s) => ({ ...s, body: { state: s.body.state === "skipped" ? "answered" : "skipped", ids: [], scale: null } }))}
                  extra={
                    <OptionButton
                      pressed={sel.body.state === "none"}
                      onClick={() => update((s) => ({ ...s, body: { state: s.body.state === "none" ? "answered" : "none", ids: [], scale: null } }))}
                      className="!min-h-14 !flex-row !px-5"
                    >
                      <span aria-hidden="true" className="text-xl">🌼</span> Nothing feels uncomfortable
                    </OptionButton>
                  }
                />

                {sel.body.ids.length > 0 && (
                  <fieldset className="mt-6 rounded-3xl border-2 border-dashed border-wood/40 p-4">
                    <legend className={`px-2 font-bold text-forest ${big}`}>How much? (you can skip this)</legend>
                    <div className="mt-2 grid grid-cols-5 gap-2" role="radiogroup" aria-label="How much it feels uncomfortable">
                      {SCALE.map((x) => (
                        <button
                          key={x.value}
                          type="button"
                          role="radio"
                          aria-checked={sel.body.scale === x.value}
                          onClick={() => update((s) => ({ ...s, body: { ...s.body, scale: x.value } }))}
                          className="choice !min-h-24 !gap-1 !px-1 !py-2 text-sm"
                        >
                          <span aria-hidden="true" className="flex h-8 items-end gap-0.5">
                            {SCALE.map((b) => (
                              <span key={b.value} className={`w-1.5 rounded-full ${b.value <= x.value ? "bg-[#C97B8E]" : "bg-wood/20"}`} style={{ height: `${b.value * 6}px` }} />
                            ))}
                          </span>
                          <span className="text-base">{x.value}</span>
                          <span className="text-xs font-semibold leading-tight text-bark">{x.label}</span>
                        </button>
                      ))}
                    </div>
                    {sel.body.scale !== null && (
                      <button type="button" onClick={() => update((s) => ({ ...s, body: { ...s.body, scale: null } }))} className="mt-3 min-h-11 font-bold text-forest underline">
                        Clear my answer
                      </button>
                    )}
                  </fieldset>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 — Comforts */}
        {step === 3 && (
          <div className="mt-6 space-y-8">
            <fieldset>
              <legend className={`font-bold text-forest ${big}`}>What helps me feel safe</legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {COMFORTS.map((c) => (
                  <OptionButton
                    key={c.id}
                    pressed={sel.comforts.ids.includes(c.id)}
                    onClick={() => update((s) => ({ ...s, comforts: { ...s.comforts, state: "answered", ids: toggleIn(s.comforts.ids, c.id) } }))}
                  >
                    <MiniIcon kind={c.id} className="h-14 w-16" />
                    <span className={simple ? "text-lg" : "text-base"}>{c.label}</span>
                  </OptionButton>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className={`font-bold text-forest ${big}`}>Things that bother me</legend>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {BOTHERS.map((b) => (
                  <OptionButton
                    key={b.id}
                    pressed={sel.comforts.bothers.includes(b.id)}
                    onClick={() => update((s) => ({ ...s, comforts: { ...s.comforts, state: "answered", bothers: toggleIn(s.comforts.bothers, b.id) } }))}
                  >
                    <MiniIcon kind={b.id} className="h-14 w-16" />
                    <span className={simple ? "text-lg" : "text-base"}>{b.label}</span>
                  </OptionButton>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="custom" className={`font-bold text-forest ${big}`}>
                Something else? <span className="font-semibold text-bark">(optional — a grown-up can help type)</span>
              </label>
              <input
                id="custom"
                value={custom}
                onChange={(e) => {
                  setCustom(e.target.value);
                  setConfirmed(false);
                }}
                maxLength={80}
                placeholder="e.g. I like to count while I wait"
                className="mt-2 min-h-14 w-full rounded-2xl border-2 border-wood/40 bg-white/70 px-4 text-lg text-forest"
                aria-describedby="custom-note"
              />
              <p id="custom-note" className="mt-1 text-sm text-bark">
                Please don&apos;t type names or private details. These words stay on this device and are never sent to AI.
              </p>
            </div>
            <StateButtons
              state={sel.comforts.state}
              onNotSure={() => update((s) => ({ ...s, comforts: { state: s.comforts.state === "not-sure" ? "answered" : "not-sure", ids: [], bothers: [] } }))}
              onSkip={() => update((s) => ({ ...s, comforts: { state: s.comforts.state === "skipped" ? "answered" : "skipped", ids: [], bothers: [] } }))}
            />
          </div>
        )}

        {/* STEP 4 — My Message */}
        {step === 4 && (
          <div className="mt-6 space-y-6">
            {/* exact selections first */}
            <section aria-labelledby="chose-title" className="no-print rounded-[28px] border-2 border-wood/25 bg-paper p-5">
              <h2 id="chose-title" className="font-serif text-3xl font-semibold text-forest">
                What I chose
              </h2>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {describeSelections(sel).map((d, i) => (
                  <div key={d.title} className="rounded-2xl bg-sand-soft p-3">
                    <dt className="text-sm font-bold text-bark">{d.title}</dt>
                    <dd className="text-lg font-bold text-forest">{d.value}</dd>
                    <button type="button" onClick={() => go(i === 0 ? 1 : i <= 2 ? 2 : 3)} className="mt-1 min-h-9 text-sm font-bold text-forest underline">
                      Change<span className="sr-only"> {d.title}</span>
                    </button>
                  </div>
                ))}
                {custom.trim() && (
                  <div className="rounded-2xl bg-sand-soft p-3 sm:col-span-2">
                    <dt className="text-sm font-bold text-bark">In my own words (not sent to AI)</dt>
                    <dd className="text-lg font-bold text-forest">{custom.trim()}</dd>
                  </div>
                )}
              </dl>
            </section>

            {!hasAnyAnswer(sel) && !custom.trim() ? (
              <div className="no-print rounded-[28px] bg-lilac-soft p-6 text-center">
                <p className="font-serif text-3xl font-semibold text-forest">Nothing chosen yet</p>
                <p className="mt-1 text-bark">Go back and pick a feeling, a place on your body, or something that helps.</p>
                <button type="button" className="btn btn-primary mt-4" onClick={() => go(1)}>
                  Back to My Feelings
                </button>
              </div>
            ) : msg.status !== "done" ? (
              <div className="no-print rounded-[28px] bg-leaf-soft p-6 text-center">
                {msg.status === "loading" ? (
                  <p role="status" className="dots text-xl font-bold text-forest">
                    Writing your message<span>.</span>
                    <span>.</span>
                    <span>.</span>
                  </p>
                ) : (
                  <>
                    <p className="text-lg text-bark">When you&apos;re happy with your choices, make your message.</p>
                    <button type="button" className="btn btn-primary mt-3 !min-h-14 !px-8 text-lg" onClick={makeMessage} disabled={!hasAnyAnswer(sel) && !custom.trim()}>
                      ✿ Make my message
                    </button>
                    {!hasAnyAnswer(sel) && <p className="mt-2 text-sm text-bark">Only your own words were added, so no message needs to be written — see below.</p>}
                  </>
                )}
              </div>
            ) : (
              <section aria-labelledby="msg-title" className="rounded-[28px] border-2 border-forest/30 bg-paper p-5 shadow-[var(--shadow-soft)]">
                <div className="no-print">
                  <h2 id="msg-title" className="font-serif text-3xl font-semibold text-forest">
                    My message
                  </h2>
                  <p className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-bold ${msg.result.source === "ai" ? "bg-lilac text-forest" : "bg-sand text-bark ring-1 ring-wood/40"}`}>
                    {msg.result.source === "ai" ? "✨ " : ""}
                    {sourceLabel}
                    {edited ? " · edited" : ""}
                  </p>
                  {msg.result.reason && <p className="mt-2 text-sm text-bark">{msg.result.reason}</p>}
                  <label htmlFor="msg-text" className="mt-4 block font-bold text-forest">
                    You can change the words
                  </label>
                  <textarea
                    id="msg-text"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      setConfirmed(false);
                    }}
                    rows={4}
                    maxLength={600}
                    className="mt-1 w-full rounded-2xl border-2 border-wood/40 bg-white/80 p-4 text-xl leading-relaxed text-forest"
                  />
                  {custom.trim() && (
                    <p className="mt-2 text-lg text-forest">
                      <span className="font-bold">In my own words:</span> {custom.trim()}
                    </p>
                  )}
                  {msg.result.source === "ai" && (
                    <details className="mt-3 rounded-2xl bg-sand-soft p-3 text-sm text-bark">
                      <summary className="cursor-pointer font-bold text-forest">For grown-ups: compare with the plain version</summary>
                      <p className="mt-2">{msg.result.template}</p>
                    </details>
                  )}

                  <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-leaf bg-leaf-soft p-4">
                    <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-1 h-6 w-6 shrink-0 accent-[#30432B]" />
                    <span className="font-bold text-forest">We read this message together, and it says what I mean.</span>
                  </label>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {speaking ? (
                      <button type="button" className="btn btn-soft" onClick={() => { window.speechSynthesis.cancel(); setSpeaking(false); }}>
                        ■ Stop reading
                      </button>
                    ) : (
                      <button type="button" className="btn btn-soft" onClick={speak} disabled={!text.trim()}>
                        🔊 Read aloud
                      </button>
                    )}
                    <button type="button" className="btn btn-outline" onClick={copy} disabled={!confirmed}>
                      Copy
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => window.print()} disabled={!confirmed}>
                      Print
                    </button>
                    <button type="button" className="btn btn-outline" onClick={download} disabled={!confirmed}>
                      Download
                    </button>
                    <button type="button" className="btn ml-auto text-forest underline" onClick={makeMessage}>
                      Make it again
                    </button>
                  </div>
                  {!confirmed && <p className="mt-2 text-sm text-bark">Tick the box above to copy, print or download.</p>}
                  <p role="status" aria-live="polite" className="mt-2 min-h-6 text-sm font-bold text-forest">
                    {status}
                  </p>
                </div>

                {/* Printable card */}
                <div className="print-area hidden">
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "22pt", margin: 0 }}>A message from me</p>
                  <p style={{ fontSize: "10pt", color: "#555", marginTop: 4 }}>LittleVoices · {new Date().toLocaleDateString()}</p>
                  <p style={{ fontSize: "16pt", lineHeight: 1.5, marginTop: 16, border: "2px solid #9CCB8E", borderRadius: 12, padding: 14 }}>{text}</p>
                  {custom.trim() && <p style={{ fontSize: "13pt" }}>In my own words: {custom.trim()}</p>}
                  <p style={{ fontWeight: 700, marginTop: 16 }}>What I chose</p>
                  <ul>
                    {describeSelections(sel).map((d) => (
                      <li key={d.title}>
                        {d.title}: {d.value}
                      </li>
                    ))}
                  </ul>
                  <p style={{ fontSize: "9pt", color: "#555", marginTop: 16 }}>
                    Message source: {sourceLabel}
                    {edited ? ", then edited" : ""}. Reviewed by the child and an adult before sharing. LittleVoices is a communication aid — it does
                    not diagnose or give medical advice. A discomfort number, if chosen, is the child&apos;s own pick and is not a clinical score.
                  </p>
                </div>
              </section>
            )}
          </div>
        )}
      </section>

      {/* ── Back / Next ── */}
      <div className="no-print mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-wood/25 pt-6">
        <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="btn btn-outline !min-h-14 !px-6 text-lg">
          ← Back
        </button>
        {step < 4 ? (
          <button type="button" onClick={next} className="btn btn-primary !min-h-14 !px-8 text-lg">
            {step === 0 ? "Let's go" : nothingChosen ? "Skip this →" : "Next →"}
          </button>
        ) : (
          <button type="button" onClick={reset} className="btn btn-outline !min-h-14 !px-6 text-lg">
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
