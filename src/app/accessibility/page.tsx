import type { Metadata } from "next";
import { PageBanner, Prose } from "@/components/Page";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "How LittleVoices is designed to be accessible, and known gaps.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageBanner kicker="for every little voice" title="Accessibility">
        We want LittleVoices to work for children who use touch, keyboards, switches, screen readers or zoom.
      </PageBanner>
      <Prose>
        <h2>What we&apos;ve done</h2>
        <ul>
          <li>Every picture has a written label, and the body picture has a full list alternative.</li>
          <li>Large touch targets (at least 48px), big text options and a &ldquo;Big pictures, few words&rdquo; reading mode.</li>
          <li>Everything works with a keyboard, with visible focus outlines. Body areas can be chosen with Tab and Space/Enter.</li>
          <li>Screen readers hear which step you&apos;re on, which choices are selected, and status updates.</li>
          <li>Read-aloud uses the device&apos;s built-in voice.</li>
          <li>
            <strong>Calm mode</strong> (button in the footer) stops all animation. It turns on automatically if your device asks for reduced motion,
            has Data Saver on, or looks low-powered.
          </li>
          <li>Text uses dark green or deep brown on light backgrounds for strong contrast. Nothing depends on hover or animation.</li>
        </ul>
        <h2>Known gaps</h2>
        <ul>
          <li>No formal audit yet, and not yet tested with children who use AAC or switch access.</li>
          <li>English only.</li>
          <li>Read-aloud voices vary by device and browser.</li>
        </ul>
      </Prose>
    </>
  );
}
