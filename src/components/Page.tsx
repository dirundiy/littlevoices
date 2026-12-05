import type { ReactNode } from "react";
import { Hills } from "./art/Decor";
import { Character, type CharacterId } from "./characters/Characters";

/** Soft banner for inner pages, finished with a wavy hill edge. */
export function PageBanner({ title, kicker, children, character }: { title: string; kicker?: string; children?: ReactNode; character?: CharacterId }) {
  return (
    <div className="relative bg-[#E8F0DC]">
      <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pb-2 pt-12 sm:grid-cols-[1fr_auto]">
        <div className="pb-6">
          {kicker && <p className="font-serif text-2xl italic text-wood">{kicker}</p>}
          <h1 className="font-serif text-5xl font-semibold text-forest sm:text-6xl">{title}</h1>
          {children && <div className="mt-4 max-w-2xl text-lg text-bark">{children}</div>}
        </div>
        {character && <Character id={character} pose="wave" className="hidden h-44 w-36 sm:block" />}
      </div>
      <Hills fill="#F5E4CC" />
    </div>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 text-lg text-bark [&_a]:font-bold [&_a]:text-forest [&_a]:underline [&_a]:decoration-cherry [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-4xl [&_h2]:font-semibold [&_h2]:text-forest [&_h3]:mt-6 [&_h3]:font-serif [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-forest [&_li]:mt-1.5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}

export function Note({ children, tone = "lilac" }: { children: ReactNode; tone?: "lilac" | "cherry" | "leaf" }) {
  const bg = { lilac: "bg-lilac-soft", cherry: "bg-cherry-soft", leaf: "bg-leaf-soft" }[tone];
  return <div className={`mt-6 rounded-[24px] border border-wood/25 ${bg} p-5 [&>p:first-child]:mt-0`}>{children}</div>;
}
