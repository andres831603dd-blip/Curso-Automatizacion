"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { navMain, navAll } from "@/data/lumina";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const accountHref = user ? "/cuenta" : "/login";

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0e0e0e]/96 backdrop-blur-sm">
      <div className="mx-auto flex h-[58px] max-w-[1180px] items-center gap-[26px] px-5">
        <Link
          href="/"
          className="flex flex-shrink-0 items-baseline gap-px tracking-[1px] no-underline"
        >
          <span className="font-condensed text-[17px] font-extrabold tracking-[1px] text-white whitespace-nowrap">
            CINE DE ANDRES
          </span>
          <span className="-translate-y-[7px] text-[13px] text-lumina-red">★</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden min-[880px]:flex flex-1 items-center gap-[16px]">
          {navMain.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="flex items-center gap-0.5 whitespace-nowrap font-condensed text-[13.5px] font-semibold uppercase tracking-[.6px] text-white/[.92] no-underline hover:text-lumina-red hover:opacity-100"
            >
              {n.label}
              {n.hasCaret && <span className="ico text-base">expand_more</span>}
            </Link>
          ))}
          <div className="flex-1" />
          <a
            href="#"
            className="flex items-center gap-1 whitespace-nowrap font-condensed text-[13.5px] font-semibold uppercase tracking-[.6px] text-white no-underline hover:text-lumina-red"
          >
            <span className="ico text-lg text-lumina-red">location_on</span>
            Elegir cine
            <span className="ico text-base">expand_more</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-0.5 whitespace-nowrap font-condensed text-[13.5px] font-semibold uppercase tracking-[.6px] text-white no-underline hover:text-lumina-red"
          >
            Elegir película
            <span className="ico text-base">expand_more</span>
          </a>
          <Link
            href={accountHref}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/[.18] text-white hover:border-lumina-red hover:text-lumina-red"
          >
            <span className="ico text-[19px]">person</span>
          </Link>
        </nav>

        {/* Mobile controls */}
        <div className="ml-auto flex items-center gap-3.5 min-[880px]:hidden">
          <a href="#" className="flex text-lumina-red">
            <span className="ico text-[22px]">location_on</span>
          </a>
          <Link href={accountHref} className="flex text-white">
            <span className="ico text-[22px]">person</span>
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex cursor-pointer border-none bg-none text-white"
          >
            <span className="ico text-[26px]">{menuOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-lumfade flex flex-col border-t border-white/[.06] px-5 pb-4 pt-2 min-[880px]:hidden">
          {navAll.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/[.05] py-[11px] px-1 font-condensed text-base font-semibold uppercase tracking-[.6px] text-white no-underline"
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
