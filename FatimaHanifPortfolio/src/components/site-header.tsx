"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChatDots, Close, Menu } from "@/components/icons";
import { LogoMark } from "@/components/logo";
import { buttonClasses } from "@/components/ui";
import { cn, nav } from "@/lib/site";

/** `askEnabled` comes from the server layout: the Ask button exists only while /ask is live (ui.md §6.1). */
export function SiteHeader({ askEnabled = false }: { askEnabled?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoMark />
          <span className="font-display text-[1.1rem] font-semibold whitespace-nowrap">Fatima Hanif</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                // With the Ask button there, md (768px) only fits if the items tighten until lg.
                "rounded-full py-2 text-[0.93rem] transition-colors",
                askEnabled ? "px-2.5 lg:px-3.5" : "px-3.5",
                isActive(item.href) ? "bg-ink text-cream" : "text-ink/75 hover:bg-ink/5 hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
          {askEnabled ? (
            <Link
              href="/ask"
              aria-current={isActive("/ask") ? "page" : undefined}
              className={buttonClasses("ghost", "ml-3 px-3 py-2 lg:px-4")}
            >
              <ChatDots size={18} />
              <span className="sr-only lg:not-sr-only">Ask</span>
            </Link>
          ) : null}
          <Link href="/hire" className={buttonClasses("primary", cn(askEnabled ? "ml-2" : "ml-3", "px-4 py-2 whitespace-nowrap"))}>
            Hire me
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-ink/15 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-cream md:hidden">
          <ul className="container-page flex flex-col py-3">
            {[
              ...nav,
              ...(askEnabled ? [{ href: "/ask", label: "Ask" }] : []),
              { href: "/hire", label: "Hire me" },
              { href: "/resume", label: "Resume" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-ink/10 py-3.5 font-display text-xl",
                    isActive(item.href) && "text-teal",
                  )}
                >
                  {item.label}
                  <span className="font-mono text-xs text-ink/50">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
