import type { Metadata } from "next";
import { Journey } from "./Journey";

export const metadata: Metadata = {
  title: "My Journey",
  description: "Choose a companion, then share your feelings, where your body feels uncomfortable and what helps — and make a message for your care team.",
};

export default function JourneyPage() {
  return <Journey />;
}
