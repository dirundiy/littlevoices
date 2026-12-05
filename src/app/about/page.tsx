import type { Metadata } from "next";
import Link from "next/link";
import { Note, PageBanner, Prose } from "@/components/Page";

export const metadata: Metadata = {
  title: "About",
  description: "Why LittleVoices exists, how its AI works, what's working and what's planned.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner kicker="small voices, big feelings" title="About LittleVoices" character="frog">
        A student prototype for the International AI Startup Challenge.
      </PageBanner>
      <Prose>
        <h2>The problem</h2>
        <p>
          Some children find it hard to say how they feel during medical visits — because they&apos;re young, anxious, overwhelmed, or find
          speaking difficult. Important information about feelings, discomfort and comfort needs can go unsaid.
        </p>

        <h2>Our approach</h2>
        <p>
          LittleVoices offers visual choices — feeling faces, a body picture and comfort cards — and turns them into a short, reviewable message
          for a parent, carer or clinician. It&apos;s a communication aid, not a diagnostic or treatment tool.
        </p>
        <p>
          Picture-based communication isn&apos;t new: augmentative and alternative communication (AAC) tools and visual supports already help many
          children. LittleVoices is focused specifically on medical visits and on producing a careful, checked summary.
        </p>

        <h2 id="ai">How the AI works — and when it doesn&apos;t</h2>
        <ol>
          <li>The child&apos;s choices are stored only in the browser tab.</li>
          <li>When they press &ldquo;Make my message&rdquo;, only fixed option codes (like <code>nervous</code>, <code>tummy</code>) go to our server. Typed words never do.</li>
          <li>
            If an AI key is configured, the server asks Anthropic&apos;s Claude for a short first-person message using only those choices, returned
            as structured JSON.
          </li>
          <li>Code then checks the draft against the choices. If it adds or drops anything, it&apos;s replaced with a plain template.</li>
          <li>Without an AI key, if the service fails, or when offline, the template is used — and clearly labelled.</li>
          <li>A child and adult must review and confirm before the message can be printed, copied or downloaded.</li>
        </ol>

        <h2>What&apos;s working and what&apos;s planned</h2>
        <h3>Working now</h3>
        <ul>
          <li>The full child journey: companion and reading level, feelings, body map (front/back + list), optional scale, comforts, message.</li>
          <li>Template message (no AI needed), AI draft with validation and fallback, editing, read-aloud, copy, print and download.</li>
          <li>Visit Prep walkthroughs, family and clinician guidance, calm mode and reduced-motion support.</li>
        </ul>
        <h3>Planned / not built</h3>
        <ul>
          <li>Translation into other languages (would be labelled and require adult checking).</li>
          <li>Testing with children, families and clinicians; accessibility audit; clinical and legal review.</li>
          <li>Custom picture sets and more appointment walkthroughs.</li>
        </ul>

        <h2>Proposed business model</h2>
        <p>
          Free access for families, with paid licensing for institutions such as children&apos;s clinics. This is an idea to test with clinician
          feedback — nothing has been validated, and there are no partnerships.
        </p>

        <Note>
          <p>
            <strong>Built with AI assistance.</strong> The code and draft content were generated with help from Anthropic&apos;s Claude from the
            founders&apos; design brief. The student founders own the concept and design decisions and are responsible for testing and
            presenting it. Competition rules on AI use should be checked with the organizer.
          </p>
        </Note>
        <p className="text-base">
          See also: <Link href="/privacy">Privacy</Link> · <Link href="/accessibility">Accessibility</Link> · <Link href="/clinicians">For Clinicians</Link>
        </p>
      </Prose>
    </>
  );
}
