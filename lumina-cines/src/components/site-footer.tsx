import { socialIcons, footerCols } from "@/data/lumina";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[.06] bg-lumina-footer px-5 pb-[26px] pt-[46px]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-[30px]">
        <div>
          <div className="mb-3.5 flex items-baseline gap-px">
            <span className="font-condensed text-[16px] font-extrabold tracking-[1px]">CINE DE ANDRES</span>
            <span className="-translate-y-[6px] text-xs text-lumina-red">★</span>
          </div>
          <p className="max-w-[220px] text-[13px] leading-[1.5] text-[#888]">
            La mejor experiencia de cine. Estrenos, salas premium y promociones exclusivas para
            nuestros socios.
          </p>
          <div className="mt-4 flex gap-2.5">
            {socialIcons.map((s) => (
              <a
                key={s}
                href="#"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/[.12] text-[#bbb] hover:border-lumina-red hover:text-lumina-red"
              >
                <span className="ico text-lg">{s}</span>
              </a>
            ))}
          </div>
        </div>
        {footerCols.map((col) => (
          <div key={col.h}>
            <div className="mb-3.5 font-condensed text-sm font-bold uppercase tracking-[1px] text-white">
              {col.h}
            </div>
            {col.links.map((l) => (
              <a
                key={l}
                href="#"
                className="block py-[5px] text-[13px] text-[#8a8a8a] no-underline hover:text-white"
              >
                {l}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-[30px] flex max-w-[1180px] flex-wrap items-center justify-between gap-2.5 border-t border-white/[.06] pt-[18px]">
        <span className="text-xs text-[#666]">
          © 2026 Cine de Andres · Réplica visual con fines de demostración
        </span>
        <div className="flex gap-2.5">
          <div className="flex items-center gap-1.5 rounded-[6px] border border-white/[.14] px-3 py-1.5 text-[11px] text-[#aaa]">
            <span className="ico text-base">android</span>
            Google Play
          </div>
          <div className="flex items-center gap-1.5 rounded-[6px] border border-white/[.14] px-3 py-1.5 text-[11px] text-[#aaa]">
            <span className="ico text-base">apple</span>
            App Store
          </div>
        </div>
      </div>
    </footer>
  );
}
