import Link from "next/link";
import { Character } from "@/components/characters/Characters";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-16 text-center">
      <Character id="fox" pose="wave" className="mx-auto h-48 w-40" />
      <h1 className="mt-4 font-serif text-5xl font-semibold text-forest">Pip can&apos;t find this page</h1>
      <p className="mt-3 text-lg text-bark">It might have moved. Let&apos;s go somewhere we know.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/journey" className="btn btn-outline">
          My Journey
        </Link>
      </div>
    </div>
  );
}
