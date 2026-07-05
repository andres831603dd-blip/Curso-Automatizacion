"use client";

import { useEffect, useState } from "react";
import { slides } from "@/data/lumina";

export function HeroCarousel() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSlideIdx((i) => (i + 1) % slides.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const slide = slides[slideIdx];
  const prev = () => setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setSlideIdx((i) => (i + 1) % slides.length);

  return (
    <section className="relative">
      <div
        key={slide.key}
        className="animate-lumpop flex flex-wrap overflow-hidden rounded-[14px]"
        style={{ background: slide.bg }}
      >
        <div className="relative flex flex-[1_1_280px] flex-col justify-center gap-3.5 px-[30px] py-[34px]">
          <div>
            <div className="font-condensed text-[clamp(30px,4.4vw,46px)] font-extrabold uppercase leading-[.96] text-lumina-red">
              {slide.t1}
            </div>
            <div className="font-condensed text-[clamp(30px,4.4vw,46px)] font-extrabold uppercase leading-[.96] text-lumina-red">
              {slide.t2}
            </div>
            <div className="mt-1.5 text-base font-semibold text-[#3a2230]">{slide.sub}</div>
          </div>
          <div className="self-start rounded-[7px] bg-lumina-yellow px-[18px] py-2 font-condensed text-[22px] font-extrabold tracking-[.5px] text-[#1a1a1a]">
            {slide.btn}
          </div>
          <div className="text-base font-bold text-lumina-purple">{slide.date}</div>
          <div className="mt-2 max-w-[230px] self-start rounded-[6px] bg-[rgba(255,210,30,.32)] px-3 py-2 text-xs font-semibold text-[#3a2230]">
            {slide.note}
          </div>
        </div>

        <div className="flex min-w-[230px] flex-[1_1_240px] flex-col justify-center gap-5 px-6 py-[30px]">
          {slide.feats.map((f) => (
            <div key={f.title} className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[9px] border-2 border-lumina-purple text-lumina-purple">
                <span className="ico text-2xl">{f.icon}</span>
              </div>
              <div>
                <div className="text-[15px] font-bold text-lumina-purple">{f.title}</div>
                <div className="max-w-[200px] text-[12.5px] leading-[1.35] text-[#6a5570]">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative flex min-h-[260px] min-w-[240px] flex-[1_1_260px] items-end justify-start p-[22px]"
          style={{ background: slide.imgBg }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg,rgba(255,255,255,.05) 0 14px,transparent 14px 28px)",
            }}
          />
          <div
            className="relative font-condensed text-[clamp(28px,4vw,40px)] font-extrabold leading-[.95] text-white"
            style={{ textShadow: "0 3px 14px rgba(0,0,0,.5)" }}
          >
            {slide.imgLabel}
          </div>
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button
              onClick={prev}
              className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border-none bg-black/45 text-white hover:bg-lumina-red"
            >
              <span className="ico text-xl">chevron_left</span>
            </button>
            <button
              onClick={next}
              className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border-none bg-black/45 text-white hover:bg-lumina-red"
            >
              <span className="ico text-xl">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex justify-center gap-2">
        {slides.map((d, idx) => (
          <button
            key={d.key}
            onClick={() => setSlideIdx(idx)}
            className="h-[9px] cursor-pointer rounded-[6px] border-none transition-all duration-300"
            style={{
              width: idx === slideIdx ? "26px" : "9px",
              background: idx === slideIdx ? "#e11414" : "rgba(255,255,255,.28)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
