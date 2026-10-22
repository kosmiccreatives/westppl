"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { WestPplLogoSmall } from "@/components/icons/WestPplLogo";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { site } from "@/lib/site";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/95 backdrop-blur-nav border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between h-24 lg:h-28">
            <Link href="/" aria-label="West PPL home" className="flex items-center">
              <WestPplLogoSmall className="h-20 lg:h-24 w-auto text-white" />
            </Link>

            <div className="flex items-center gap-8">
              <nav aria-label="Main" className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`font-caps text-xs transition-colors hover:text-pink ${
                      isActive(item.href) ? "text-pink" : "text-white/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link href="/apply" className="btn-primary text-[10px] md:text-xs py-2 px-4 md:py-2.5 md:px-5">
                Apply
              </Link>
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 -mr-2 text-white hover:text-pink transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            <div className="flex items-center justify-between h-24 px-6">
              <WestPplLogoSmall className="h-20 w-auto text-white" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 -mr-2 text-white hover:text-pink transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 px-6 pt-10">
              <ul className="space-y-2">
                {[{ label: "Home", href: "/" }, ...navItems].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 font-headline text-5xl text-white hover:text-pink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="px-6 pb-10 space-y-6">
              <Link href="/apply" onClick={() => setMobileMenuOpen(false)} className="btn-primary w-full">
                Apply for Membership
              </Link>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-caps text-xs text-white/60"
              >
                <InstagramIcon className="w-4 h-4" />
                {site.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
