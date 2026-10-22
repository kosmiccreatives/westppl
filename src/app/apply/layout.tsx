import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apply for Membership",
  description:
    "Tell us a little about yourself. Every West PPL application is read by a person.",
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
