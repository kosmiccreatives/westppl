import Link from "next/link";
import { WestPplLogoSmall } from "@/components/icons/WestPplLogo";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { site } from "@/lib/site";

const links = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Apply", href: "/apply" },
];

/** Site-wide footer. */
export function Footer() {
  return (
    <footer className="bg-black border-t border-border pt-16 pb-10 px-6 md:px-10 lg:px-16 xl:px-24">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-14">
          <div>
            <Link href="/" aria-label="West PPL home" className="inline-block mb-4">
              <WestPplLogoSmall className="h-14 w-auto text-white" />
            </Link>
            <p className="font-body text-sm text-white/60">{site.tagline}</p>
            <p className="font-caps text-[10px] text-pink mt-3">
              Miami &bull; New York &bull; Los Angeles
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Footer" className="flex gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-caps text-xs text-white/80 hover:text-pink transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-6">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-body text-sm text-white/60 hover:text-pink transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                {site.instagramHandle}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="font-body text-sm text-white/60 hover:text-pink transition-colors"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-4">
          <p className="font-caps text-[10px] text-white/40">
            &copy; {new Date().getFullYear()} West PPL
          </p>
          <div className="flex gap-8">
            <Link
              href="/privacy"
              className="font-caps text-[10px] text-white/40 hover:text-pink transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="font-caps text-[10px] text-white/40 hover:text-pink transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
