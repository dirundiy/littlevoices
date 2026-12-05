import type { Metadata } from "next";
import Link from "next/link";
import { Note, PageBanner, Prose } from "@/components/Page";

export const metadata: Metadata = {
  title: "For Families",
  description: "How parents and carers can use LittleVoices with a child before and during a medical visit, and how to review the message.",
};

export default function FamiliesPage() {
  return (
    <>
      <PageBanner kicker="guidance & support" title="For Families" character="cat">
        LittleVoices helps your child show how they feel using pictures and simple words, then turns their choices into a short message you can
        review together and share with the care team.
      </PageBanner>
      <Prose>
        <h2>How to use it together</h2>
        <ol>
          <li>
            <strong>Before the visit:</strong> read a <Link href="/visit-prep">Visit Prep</Link> walkthrough so your child knows what to expect.
          </li>
          <li>
            <strong>Start the journey:</strong> let your child choose a companion (or none) and a reading style. No names or sign-up are needed.
          </li>
          <li>
            <strong>Let your child lead.</strong> Offer help with reading, but try not to suggest answers. &ldquo;Not sure&rdquo; and
            &ldquo;Skip&rdquo; are always fine.
          </li>
          <li>
            <strong>Make the message</strong>, then read it aloud together and check it says what your child means. Change any words that
            aren&apos;t right.
          </li>
          <li>
            <strong>Confirm and share:</strong> tick the review box, then show the screen, print it, copy it or download it for the care team.
          </li>
        </ol>

        <h2>Reviewing the message</h2>
        <ul>
          <li>The exact choices are always shown first, above the message.</li>
          <li>
            The message is labelled either <em>AI-written draft, checked against the choices</em> or <em>Made directly from the choices (no AI)</em>.
          </li>
          <li>The AI draft is automatically checked: if it adds a feeling, body area, severity, timing or anything medical that wasn&apos;t chosen, it&apos;s replaced by the plain version.</li>
          <li>The optional &ldquo;how much&rdquo; number is your child&apos;s own pick. LittleVoices never interprets it.</li>
        </ul>

        <Note tone="cherry">
          <p>
            <strong>What LittleVoices is not.</strong> It doesn&apos;t diagnose, assess or treat anything, and it isn&apos;t a replacement for your
            child&apos;s usual communication methods or AAC system. If your child seems unwell or in danger, contact your care team or local
            emergency number.
          </p>
        </Note>

        <h2>Privacy in short</h2>
        <ul>
          <li>No accounts, names, birth dates or medical records.</li>
          <li>Choices stay in the browser tab and disappear when you leave or press Exit.</li>
          <li>When AI is switched on, only the picture choices (fixed option codes) are sent — never typed words.</li>
          <li>For the competition demo, please use pretend (fictional) answers.</li>
        </ul>
        <p>
          Read more on our <Link href="/privacy">privacy page</Link>. If your child uses an AAC system, a speech-language professional can help
          you think about whether a tool like this fits alongside it —{" "}
          <a href="https://www.asha.org/public/speech/disorders/aac/" target="_blank" rel="noopener noreferrer">
            ASHA explains AAC here
          </a>
          .
        </p>
        <p>
          <Link href="/journey" className="btn btn-primary !text-paper !no-underline">
            Begin the journey
          </Link>
        </p>
      </Prose>
    </>
  );
}
