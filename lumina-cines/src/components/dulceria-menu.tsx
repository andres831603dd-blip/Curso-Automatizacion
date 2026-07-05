"use client";

import { useState } from "react";
import { concessionItems, concessionCategories } from "@/data/lumina";

export function DulceriaMenu() {
  const [category, setCategory] = useState<string>("Todos");
  const list =
    category === "Todos"
      ? concessionItems
      : concessionItems.filter((i) => i.category === category);

  return (
    <section className="mt-[30px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-condensed text-[30px] font-extrabold uppercase tracking-[.8px]">
          Nuestra dulcería
        </h2>
      </div>

      <div className="mt-[18px] flex flex-wrap gap-2.5">
        {["Todos", ...concessionCategories].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className="rounded-[7px] px-[14px] py-[9px] font-condensed text-[13.5px] font-semibold uppercase tracking-[.5px] transition-colors"
            style={
              category === c
                ? { background: "#e11414", color: "#fff", border: "1px solid transparent" }
                : {
                    background: "#1c1c1c",
                    color: "#e6e6e6",
                    border: "1px solid rgba(255,255,255,.08)",
                  }
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-[18px]">
        {list.map((item) => (
          <div
            key={item.name}
            className="cursor-pointer overflow-hidden rounded-[10px] border border-white/[.05] bg-lumina-panel transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,.5)]"
          >
            <div
              className="relative flex aspect-[4/3] items-end p-3.5"
              style={{ background: `linear-gradient(160deg,${item.a},${item.b})` }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(125deg,rgba(255,255,255,.04) 0 10px,transparent 10px 22px)",
                }}
              />
              <span className="absolute right-2.5 top-2.5 rounded-[5px] bg-black/60 px-2 py-[3px] font-condensed text-xs font-bold text-white">
                {item.price}
              </span>
              <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-[9px] bg-black/35 text-white">
                <span className="ico text-xl">{item.icon}</span>
              </div>
              <div
                className="relative font-condensed text-xl font-extrabold uppercase leading-[.95] text-white"
                style={{ textShadow: "0 3px 12px rgba(0,0,0,.6)" }}
              >
                {item.name}
              </div>
            </div>
            <div className="px-[13px] pb-[14px] pt-[13px]">
              <div className="font-condensed text-[15px] font-bold uppercase leading-[1.05] tracking-[.4px]">
                {item.name}
              </div>
              <div className="mt-1.5 text-[11.5px] leading-[1.3] text-[#8a8a8a]">
                {item.desc}
              </div>
              {item.tag && (
                <div className="mt-3 rounded-[6px] border border-white/10 py-[7px] text-center font-condensed text-[12.5px] font-semibold uppercase tracking-[.6px] text-[#cfcfcf]">
                  {item.tag}
                </div>
              )}
              <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-[7px] bg-lumina-red py-2 font-condensed text-[13px] font-bold uppercase tracking-[.5px] text-white hover:bg-lumina-red-dark">
                <span className="ico text-base">add</span>
                Agregar
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
