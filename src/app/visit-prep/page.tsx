import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/Page";
import { VISITS } from "@/data/visits";
import { VisitCard } from "./VisitCard";

export const metadata: Metadata = {
  title: "Visit Prep",
  description: "Short, factual walkthroughs of common appointments — a check-up, a blood test, an X-ray and waiting — for children and their grown-ups.",
};

export default function VisitPrepPage() {
  return (
    <>
      <PageBanner kicker="know what to expect" title="Visit Prep" character="fox">
        Short walkthroughs of common appointments. Read them together before a visit so there are fewer surprises.
      </PageBanner>
      <div className="mx-auto grid max-w-6xl items-start gap-6 px-4 pt-6 md:grid-cols-2">
        {VISITS.map((v) => (
          <VisitCard key={v.id} visit={v} />
        ))}
      </div>
      <div className="mx-auto mt-10 max-w-3xl px-4 text-center">
        <p className="text-lg text-bark">Ready to share how you feel?</p>
        <Link href="/journey" className="btn btn-primary mt-3">
          Begin My Journey
        </Link>
      </div>
    </>
  );
}
