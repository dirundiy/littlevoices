import type { Metadata } from "next";
import { Note, PageBanner, Prose } from "@/components/Page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What LittleVoices does and doesn't collect.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageBanner kicker="kept simple" title="Privacy">
        LittleVoices is designed to work without knowing who anyone is.
      </PageBanner>
      <Prose>
        <h2>What we don&apos;t collect</h2>
        <ul>
          <li>No accounts, names, birth dates, addresses, photos or medical records.</li>
          <li>No analytics, advertising or tracking tools.</li>
          <li>No database: choices and messages are not stored on any server.</li>
        </ul>

        <h2>Where choices live</h2>
        <p>
          While you use the journey, choices are kept in the browser tab&apos;s memory only. They disappear when you press Exit, close the tab, or
          leave the page. Nothing is saved to the device unless you choose Download or Print.
        </p>

        <h2>The AI service</h2>
        <ul>
          <li>Only fixed option codes (for example: <code>nervous</code>, <code>tummy</code>, <code>loud-noises</code>) are sent to our server and, if AI is switched on, to Anthropic to write the draft message.</li>
          <li>Words typed into &ldquo;Something else?&rdquo; or edits to the message are never sent anywhere.</li>
          <li>Without an AI key, no third party is contacted at all.</li>
          <li>Our server doesn&apos;t log choices. A short-lived counter of request times per IP address is kept in memory to prevent misuse.</li>
        </ul>

        <Note tone="cherry">
          <p>
            <strong>Demo use only.</strong> For the competition demo, please use pretend (fictional) answers. LittleVoices is a student prototype
            and does not claim compliance with HIPAA, COPPA, GDPR or similar laws; it would need legal, privacy and child-safety review before
            any real use with children.
          </p>
        </Note>
      </Prose>
    </>
  );
}
