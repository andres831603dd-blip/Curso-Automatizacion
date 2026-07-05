import { SiteHeader } from "@/components/site-header";
import { HeroCarousel } from "@/components/hero-carousel";
import { Cartelera } from "@/components/cartelera";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-lumina-bg text-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1180px] flex-1 px-5 pb-[60px] pt-[22px]">
        <HeroCarousel />
        <Cartelera />
      </main>
      <SiteFooter />
    </div>
  );
}
