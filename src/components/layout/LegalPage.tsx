import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";

/** Shared layout for Privacy and Terms. */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <section className="pt-36 lg:pt-44 pb-24 px-6 md:px-10 lg:px-16 xl:px-24">
        <div className="max-w-[760px] mx-auto">
          <p className="font-caps text-pink">Legal</p>
          <h1 className="font-headline text-5xl md:text-7xl mt-4">{title}</h1>
          <p className="font-caps text-[10px] text-white/50 mt-6">Last updated {updated}</p>
          <div className="mt-12 space-y-10 font-body text-white/70 leading-relaxed [&_h2]:font-headline [&_h2]:text-2xl [&_h2]:text-white [&_h2]:mb-3 [&_a]:text-pink [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_p+p]:mt-3">
            {children}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
