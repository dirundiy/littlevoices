# LittleVoices 🌸

*Small voices. Big feelings.*

LittleVoices is a child-friendly communication aid for medical visits, built as a student prototype for the International AI Startup Challenge. A child picks a companion, then chooses feeling faces, places on a body picture and things that help or bother them. LittleVoices turns those choices into a short first-person message that the child and an adult review together, then read aloud, print, copy or download.

**It is a communication aid, not a diagnostic or treatment tool.** The companions are friends, not clinicians.

> Built with Next.js (React + TypeScript). The brief suggested Vite, but allowed "simpler equivalents"; Next.js provides the required server-side AI endpoint in the same project.

---

## Quick start

Requirements: [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
cp .env.example .env.local   # optional: add ANTHROPIC_API_KEY for AI-written drafts
npm run dev                  # open http://localhost:3000
```

Without a key, everything works. Messages are built by a fixed template and labelled **"Made directly from the choices (no AI)"**.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` / `npm start` | Production build / run it |
| `npm test` | Unit tests (Vitest): template, AI-output validator, input sanitizing, demo mode |
| `npm run e2e` | End-to-end checks in real Edge or Chrome (needs `npm start` running in another terminal) |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | No | Turns on AI-written drafts. Used on the server only; never sent to the browser. |
| `ANTHROPIC_MODEL` | No | Defaults to `claude-opus-5-5`. |

## Dependencies

- Runtime: `next`, `react`, `react-dom`, `@anthropic-ai/sdk`, `zod`, `server-only`
- Development: `typescript`, `tailwindcss`, `eslint`, `vitest`, `playwright-core` (it drives the Edge or Chrome already installed; no browser download)
- Fonts: Cormorant Garamond and Nunito, self-hosted at build time via `next/font`

## Deploying (Vercel, free tier)

1. Push the folder to GitHub. `.env.local` is git-ignored.
2. Import the repository at <https://vercel.com/new>. Next.js is detected automatically.
3. Optional: add `ANTHROPIC_API_KEY` under *Settings → Environment Variables*.
4. Click Deploy.

Any Node host also works with `npm run build && npm start`.

---

## How it works (beginner-friendly)

```
src/
├── app/
│   ├── page.tsx                 ← homepage (hero, How I Can Share, tools, companions)
│   ├── journey/Journey.tsx      ← the whole child flow: Start → Feelings → Body → Comforts → My Message
│   ├── visit-prep/              ← appointment walkthroughs (expandable cards)
│   ├── families/, clinicians/, about/, privacy/, accessibility/
│   ├── api/message/route.ts     ← server endpoint: receives option IDs, returns the message
│   ├── layout.tsx, globals.css  ← shared shell, exact brand palette, animations, print styles
├── data/
│   ├── options.ts               ← every feeling, body area, comfort and "bothers me" choice
│   └── visits.ts                ← Visit Prep content with MedlinePlus sources
├── lib/
│   ├── message.ts               ← template builder, AI-output validator, export text (no network)
│   ├── ai.ts                    ← server-only Claude call with fallback to the template
│   └── rateLimit.ts
└── components/
    ├── characters/Characters.tsx ← Pip (fox), Luna (owl), Moss (frog), Biscuit (cat): blink, wave, point
    ├── art/                      ← garden scene, wisteria, hydrangeas, hills, feeling faces, icons
    ├── journey/BodyMap.tsx       ← accessible front/back body picture
    └── motion/                   ← Calm mode, parallax, scroll reveals, petals
tests/
├── message.test.ts               ← unit tests
└── e2e.mjs                       ← full-flow browser checks
```

### AI and non-AI behaviour

| Situation | What happens | Label shown |
|---|---|---|
| No API key (demo mode) | Template message built from the choices | "Made directly from the choices (no AI)" + "Demo mode" |
| API key set, AI draft passes checks | Claude's draft is shown, and the plain template is available to compare | "AI-written draft, checked against the choices" |
| AI draft adds or drops anything | The draft is discarded and the template is used | "no AI" + the reason (e.g. "added body area") |
| AI service error, refusal or timeout | Template | "no AI" + "couldn't be reached" |
| Browser offline or server unreachable | Template built **on the device** | "no AI" + "couldn't reach the server" |

**What the AI receives:** only option codes from fixed lists, such as `nervous`, `tummy` and `loud-noises`. The server discards unknown values. Typed words ("Something else?") and edits to the message are **never** sent.

**How the AI is checked** (`validateMessage` in `src/lib/message.ts`):
- every chosen feeling, body area, comfort and "bothers me" item must appear;
- no unchosen feeling, body area or bother may appear;
- the message may contain no pain, severity, timing, symptom, diagnosis or advice words;
- the only number allowed is the child's chosen 1–5 value;
- "not sure", "skipped" and "nothing feels uncomfortable" must be stated.

The model call uses structured JSON output (`{ message }`), low effort, and Anthropic's server-side refusal fallback (`fallbacks: "default"`). Before anything can be copied, printed or downloaded, a person must tick *"We read this message together, and it says what I mean."* Editing the message clears that tick.

**Brief example:** choosing *nervous*, *tummy*, *loud noises* and *my parent nearby* produces exactly: *"I feel nervous. My stomach feels uncomfortable. Loud noises bother me, and I would like my parent to stay nearby."* A unit test and an end-to-end test both check this.

---

## Demo walkthrough (about 3 minutes)

1. **Problem:** some children find it hard to say how they feel at medical visits. Show the homepage.
2. **Journey:** click *Begin My Journey*. Choose Pip, keep *Big pictures, few words*, then click *Let's go*.
3. **Feelings:** tap *Nervous*. Point out that "I'm not sure" and "Skip" are always available.
4. **Body:** tap the tummy on the picture and show that the list stays in sync. Mention the optional "how much" scale has no default and isn't interpreted.
5. **Comforts:** choose *My parent nearby* and *Loud noises*.
6. **Message:** show "What I chose" first, then click *Make my message*. Point out the source label, read it aloud, tick the review box and print.
7. **Why it's different:** the AI sees only picture codes, can't add symptoms, and falls back to a template when unsure.
8. **Business model (proposed, not validated):** free for families, with paid institutional licensing. Existing AAC tools are relevant comparators; LittleVoices doesn't claim to be the first.

Use **fictional** answers only in the demo.

---

## Test results (2026-12-05)

- `npm run typecheck`: no errors
- `npm run lint`: no problems
- `npm test`: **22 / 22 passed**
- `npm run build`: succeeded (11 routes)
- `npm run e2e`: **37 / 37 checks passed**, on two consecutive runs. Covered:
  - the full flow with the mouse, including the exact example message;
  - Back keeps earlier choices;
  - export stays locked until reviewed, editing requires review again, and download works;
  - the print view shows only the message card;
  - Exit clears everything and returns to the homepage;
  - a keyboard-only run (focus moves to each step, body areas can be chosen with Space, skip and not-sure are stated);
  - every page fits a 375px phone with no sideways scrolling, and tapping works on touch screens;
  - reduced motion turns Calm mode on;
  - homepage and Visit Prep cards expand and close;
  - the offline fallback works.
- **Not tested:** live Claude output, because no API key was available while building. Try it once with a key before the demo.

Bugs found by the tests and fixed:
- the CSS checkmark leaked into button names for screen readers;
- two buttons were both named "Back";
- the "Get Started" button overflowed on phones;
- motion briefly switched on for reduced-motion users.

## Fully working vs. mocked or planned

**Working:** the homepage and all pages, the complete child journey, the template message, the AI draft with validation and fallback, editing, read-aloud (the browser's built-in voice), copy, print and download, Visit Prep, Calm mode, reduced-motion support, and keyboard and mobile support.

**Not built / planned:**
- Translation. Optional in the brief; it would need clear labelling and an adult to check it.
- An email sign-up, which the approved mockup shows as "Stay in Bloom". It was left out on purpose because there's no backend, and the brief forbids pretend features.
- Photography. The brief allowed blended photos "where appropriate"; all imagery here is original SVG illustration.
- Testing with children, families or clinicians; a formal accessibility audit; clinical, legal and child-safety review.
- A shared rate-limit store for multi-instance hosting.

**Limitations:** clinical usefulness, trademark availability and business viability are unvalidated. LittleVoices makes no HIPAA, COPPA or GDPR claims. Check the competition's eligibility and AI-disclosure rules at <https://www.joiniasc.org/competition>.

## Image assets

All characters (Pip, Luna, Moss, Biscuit), the garden scene, flowers, icons, feeling faces and the body picture are **original SVG artwork made for this project**. They were inspired by the qualities of the brief's reference images, not copied from them. Fonts are under the SIL Open Font License. To swap in other artwork, replace the components in `src/components/characters/` and `src/components/art/`. Each one is self-contained.

## AI assistance disclosure

The code and draft content were generated with AI assistance (Anthropic's Claude) from the founders' design brief. The student founders own the concept and design decisions, and are responsible for testing, verifying content and understanding the architecture before presenting it.
