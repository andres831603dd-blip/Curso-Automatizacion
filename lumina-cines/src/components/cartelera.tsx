"use client";

import { useState } from "react";
import { movies, filters } from "@/data/lumina";

export function Cartelera() {
  const [rec, setRec] = useState(false);
  const list = rec ? movies.filter((m) => m.rec) : movies;

  return (
    <section className="mt-[30px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-condensed text-[30px] font-extrabold uppercase tracking-[.8px]">
          Películas en cartelera
        </h2>
        <button
          onClick={() => setRec((v) => !v)}
          className="flex items-center gap-[7px] rounded-[30px] px-4 py-2 font-condensed text-[13px] font-bold uppercase tracking-[.6px] text-white"
          style={{
            background: rec ? "#b80f0f" : "#e11414",
            border: rec ? "2px solid #fff" : "2px solid transparent",
          }}
        >
          <span className="ico text-lg">mood</span>
          Recomendado
        </button>
      </div>

      <div className="mt-[18px] flex flex-wrap gap-2.5">
        {filters.map((ft) => (
          <button
            key={ft}
            className="flex items-center gap-2 rounded-[7px] border border-white/[.08] bg-lumina-panel-2 px-[14px] py-[9px] font-condensed text-[13.5px] font-semibold uppercase tracking-[.5px] text-[#e6e6e6] hover:border-lumina-red hover:text-white"
          >
            {ft}
            <span className="ico text-[17px] text-lumina-red">expand_more</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-[18px]">
        {list.map((m) => (
          <div
            key={m.title}
            className="cursor-pointer overflow-hidden rounded-[10px] border border-white/[.05] bg-lumina-panel transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,.5)]"
          >
            <div
              className="relative flex aspect-[2/3] items-end p-3.5"
              style={{ background: `linear-gradient(160deg,${m.a},${m.b})` }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(125deg,rgba(255,255,255,.04) 0 10px,transparent 10px 22px)",
                }}
              />
              <span className="absolute right-2.5 top-2.5 flex items-center gap-[3px] rounded-[5px] bg-black/60 px-2 py-[3px] font-condensed text-xs font-bold text-white">
                <span className="ico text-sm">schedule</span>
                {m.dur}
              </span>
              <div className="absolute left-3 top-3 text-[10px] font-bold tracking-[1.5px] text-white/[.55]">
                {m.genre}
              </div>
              <div
                className="relative font-condensed text-2xl font-extrabold uppercase leading-[.95] text-white"
                style={{ textShadow: "0 3px 12px rgba(0,0,0,.6)" }}
              >
                {m.title}
              </div>
            </div>
            <div className="px-[13px] pb-[14px] pt-[13px]">
              <div className="flex items-start justify-between gap-2">
                <div className="font-condensed text-[15px] font-bold uppercase leading-[1.05] tracking-[.4px]">
                  {m.title}
                </div>
                <span
                  className="mt-px flex-shrink-0 rounded-[4px] px-[7px] py-[2px] font-condensed text-[11px] font-bold tracking-[.5px] text-white"
                  style={{ background: m.rc }}
                >
                  {m.rating}
                </span>
              </div>
              <div className="mt-1.5 text-[11.5px] leading-[1.3] text-[#8a8a8a]">{m.formats}</div>
              {m.tag && (
                <div className="mt-3 rounded-[6px] border border-white/10 py-[7px] text-center font-condensed text-[12.5px] font-semibold uppercase tracking-[.6px] text-[#cfcfcf]">
                  {m.tag}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
