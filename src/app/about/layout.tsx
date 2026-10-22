import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "West PPL is a private social community rooted in Miami — real connections, curated gatherings, and people worth knowing.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
