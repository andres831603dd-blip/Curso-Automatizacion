import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DulceriaMenu } from "@/components/dulceria-menu";

export default function DulceriaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-lumina-bg text-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 pb-[60px] pt-[22px]">
        <section
          className="flex flex-wrap overflow-hidden rounded-[14px]"
          style={{ background: "linear-gradient(120deg,#fbf3e4,#f8efe6)" }}
        >
          <div className="flex flex-[1_1_280px] flex-col justify-center gap-3.5 px-[30px] py-[34px]">
            <div>
              <div className="font-condensed text-[clamp(30px,4.4vw,46px)] font-extrabold uppercase leading-[.96] text-lumina-red">
                Dulcería
              </div>
              <div className="mt-1.5 text-base font-semibold text-[#3a2230]">
                Canchita recién hecha, bebidas heladas y combos para disfrutar tu película
              </div>
            </div>
            <div className="self-start rounded-[7px] bg-lumina-yellow px-[18px] py-2 font-condensed text-[22px] font-extrabold tracking-[.5px] text-[#1a1a1a]">
              PIDE EN SALA
            </div>
            <div className="mt-2 max-w-[280px] self-start rounded-[6px] bg-[rgba(255,210,30,.32)] px-3 py-2 text-xs font-semibold text-[#3a2230]">
              *Recoge tu pedido antes de ingresar a sala
            </div>
          </div>

          <div className="flex min-w-[230px] flex-[1_1_240px] flex-col justify-center gap-5 px-6 py-[30px]">
            {[
              { icon: "local_movies", title: "Siempre fresco", desc: "Canchita hecha al momento durante toda la función" },
              { icon: "bolt", title: "Pedido rápido", desc: "Recógelo en menos de 5 minutos en counter" },
              { icon: "stars", title: "Suma puntos", desc: "Acumula puntos Cine de Andres Club en cada compra" },
            ].map((f) => (
              <div key={f.title} className="flex items-start gap-3.5">
                <div className="flex h-[42px] w-[42px] flex-shrink-0 items-center justify-center rounded-[9px] border-2 border-lumina-purple text-lumina-purple">
                  <span className="ico text-2xl">{f.icon}</span>
                </div>
                <div>
                  <div className="text-[15px] font-bold text-lumina-purple">{f.title}</div>
                  <div className="max-w-[200px] text-[12.5px] leading-[1.35] text-[#6a5570]">
                    {f.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="relative flex min-h-[260px] min-w-[240px] flex-[1_1_260px] items-end justify-start p-[22px]"
            style={{ background: "linear-gradient(160deg,#e1a91f,#a86a10)" }}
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
              COMBOS
            </div>
          </div>
        </section>

        <DulceriaMenu />
      </main>
      <SiteFooter />
    </div>
  );
}
