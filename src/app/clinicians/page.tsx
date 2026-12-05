import type { Metadata } from "next";
import Link from "next/link";
import { Note, PageBanner, Prose } from "@/components/Page";

export const metadata: Metadata = {
  title: "For Clinicians",
  description: "What a LittleVoices message is, what it isn't, and how to review it with a child.",
};

export default function CliniciansPage() {
  return (
    <>
      <PageBanner kicker="care & communication" title="For Clinicians" character="owl">
        A LittleVoices message is a child&apos;s own picture choices, put into a few plain sentences. It&apos;s a conversation starter — not an
        assessment.
      </PageBanner>
      <Prose>
        <h2>What you&apos;ll see</h2>
        <ul>
          <li>
            <strong>The child&apos;s exact choices</strong> — feelings, body areas (front/back picture or list), an optional 1–5 &ldquo;how
            much&rdquo; pick, what helps and what bothers them.
          </li>
          <li>
            <strong>Explicit gaps:</strong> &ldquo;not sure&rdquo;, &ldquo;skipped&rdquo; and &ldquo;nothing feels uncomfortable&rdquo; are stated
            rather than silently left out.
          </li>
          <li>
            <strong>A short first-person message</strong>, labelled as either an AI-written draft or made directly from the choices, and marked if
            the child or adult edited it.
          </li>
          <li>Optional words the child typed (&ldquo;in my own words&rdquo;) are shown separately.</li>
        </ul>

        <h2>How to review it</h2>
        <ol>
          <li>Read the choices list, not just the sentence.</li>
          <li>Check the message with the child: &ldquo;Is this what you wanted to tell me?&rdquo;</li>
          <li>Use it to guide your own questions and examination — it adds nothing beyond what the child chose.</li>
          <li>Treat the 1–5 pick as the child&apos;s self-report in their own terms. It is not a validated pain scale and is not interpreted.</li>
        </ol>

        <h2>How the AI is constrained</h2>
        <ul>
          <li>The model receives only fixed option codes — no free text, names or identifiers.</li>
          <li>It&apos;s instructed to keep every choice, add nothing, avoid pain/severity/timing words and give no advice.</li>
          <li>
            Its output is checked by code against the selections. Any added feeling, body area, number, timing, symptom or medical term causes it
            to be discarded and replaced by a deterministic template.
          </li>
          <li>Families must tick a review box before the message can be printed, copied or downloaded.</li>
        </ul>

        <Note tone="cherry">
          <p>
            <strong>Limitations.</strong> LittleVoices is a student prototype. It has not been clinically validated or tested with children, is not a
            medical device, and doesn&apos;t replace a child&apos;s established AAC system, interpreter or your clinical judgement. Picture choices
            can be misread or chosen by mistake — always confirm with the child.
          </p>
        </Note>

        <h2>Feedback welcome</h2>
        <p>
          The founders want clinician feedback before making any claims about usefulness. See <Link href="/about">About</Link> for what&apos;s
          working, what&apos;s planned, and how the AI works.
        </p>
      </Prose>
    </>
  );
}
