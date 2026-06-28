"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./logo";
import { NAV_LINKS, siteConfig, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "container-page flex items-center justify-between rounded-2xl border transition-all duration-300",
          scrolled
            ? "border-border/80 bg-ivory/85 py-2.5 shadow-soft backdrop-blur-xl"
            : "border-transparent bg-transparent py-3.5"
        )}
      >
        <Logo variant={scrolled ? "dark" : "light"} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors duration-200",
                scrolled
                  ? isActive(link.href)
                    ? "text-emerald-800"
                    : "text-foreground/70 hover:text-emerald-800"
                  : isActive(link.href)
                    ? "text-white"
                    : "text-white/80 hover:text-white"
              )}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-500" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.contact.phoneHref}`}
            className={cn(
              "hidden items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-medium transition-colors xl:inline-flex",
              scrolled
                ? "text-emerald-800 hover:bg-emerald-50"
                : "text-white/90 hover:bg-white/10"
            )}
          >
            <Phone className="h-4 w-4" />
            {siteConfig.contact.phoneDisplay}
          </a>

          <Button
            asChild
            className="hidden cursor-pointer rounded-full bg-gold-500 text-emerald-950 shadow-gold hover:bg-gold-400 sm:inline-flex"
          >
            <a
              href={whatsappLink("Assalam-o-Alaikum! I'd like to enquire about your packages.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </Button>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className={cn(
                    "cursor-pointer rounded-full lg:hidden",
                    scrolled
                      ? "border-emerald-200 bg-white/70 text-emerald-800"
                      : "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  )}
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[88%] max-w-sm bg-ivory">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-4 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className={cn(
                          "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isActive(link.href)
                            ? "bg-emerald-50 text-emerald-800"
                            : "text-foreground/80 hover:bg-emerald-50/60"
                        )}
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 p-4">
                <Button
                  asChild
                  className="cursor-pointer rounded-full bg-gold-500 text-emerald-950 hover:bg-gold-400"
                >
                  <a
                    href={whatsappLink("Assalam-o-Alaikum! I'd like to enquire about your packages.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200 px-4 py-2.5 text-sm font-medium text-emerald-800"
                >
                  <Phone className="h-4 w-4" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
