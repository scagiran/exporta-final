import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { HERO_POINTS, WORK_ITEMS } from '../data/exportaData';

interface HeroProps {
  onSelectWork: (id: string) => void;
  onNavigate: (hash: string) => void;
}

export default function Hero({ onSelectWork, onNavigate }: HeroProps) {
  return (
    <section id="top" className="relative" aria-label="ExPorta tanıtım">
      {/* Main Maritime Hero Stage */}
      <div
        id="hero-stage"
        className="relative overflow-hidden bg-[#142D47] text-white"
      >
        {/* Background Responsive Trade Route Map */}
        <div
          className="relative lg:absolute lg:inset-0 pointer-events-none select-none order-2 lg:order-none"
          aria-hidden="true"
        >
          <picture className="block w-full h-full">
            <source
              media="(max-width: 599px)"
              srcSet="/assets/aistudio/harita-telefon_444059c5.webp"
            />
            <source
              media="(max-width: 899px)"
              srcSet="/assets/aistudio/harita-tablet_e10451bd.webp"
            />
            <source
              media="(max-width: 1199px)"
              srcSet="/assets/aistudio/harita-kucuk-ekran_ba86ed33.webp"
            />
            <source
              media="(max-width: 1599px)"
              srcSet="/assets/aistudio/harita-dizustu_8faf6334.webp"
            />
            <img
              src="/assets/aistudio/harita_a66283fc.webp"
              alt=""
              referrerPolicy="no-referrer"
              className="block h-[270px] sm:h-[360px] lg:h-full w-full object-cover object-right lg:object-[78%_center]"
            />
          </picture>
          {/* Measured gradient scrim for effortless text legibility */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0F2438] via-[#0F2438]/90 via-[36%] to-transparent to-[64%]" />
          <div className="hidden lg:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A1A2B]/65 to-transparent" />
          <div className="lg:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#142D47] to-transparent" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 pt-[96px] pb-8 lg:pt-[124px] lg:pb-[64px] lg:min-h-[640px] flex flex-col justify-center">
          <div className="max-w-[600px]">
            <p className="font-sans text-[1rem] sm:text-[1.125rem] font-medium text-[#7FE8D8] leading-snug mb-3">
              Üretiyorsunuz, hazırsınız ama ihracatınız düşük mü?
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Peki doğru alıcı sizi tanıyor mu?
            </h1>
            <p className="mt-5 text-[1.02rem] sm:text-[1.08rem] font-medium text-[#EBF2F7] leading-[1.58] max-w-[58ch]">
              Haftalar, hatta aylar süren alıcı taramasını ve dil engeli nedeniyle araştıramadığınız
              pazarları tek düzende toplar. Sipariş, sevkiyat ve evrak yükünü hafifletip ihracatın
              her aşamasını düzenli bir iş akışına dönüştürür; böylece ekibiniz müşteri ilişkilerine
              daha fazla zaman ayırır.
            </p>

            <ul className="mt-5 grid gap-2.5 text-[0.95rem] sm:text-[1rem] text-[#DCE7F0] leading-snug">
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    className="h-4 w-4 mt-[3px] shrink-0 text-[#2DD4BF]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#iletisim"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#iletisim');
                }}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-[#0D8A7C] px-6 py-3 text-[0.975rem] font-semibold text-white transition-all duration-150 hover:bg-[#0A7368] shadow-[0_6px_20px_-6px_rgba(13,138,124,0.6)] whitespace-nowrap"
              >
                <span>Ön görüşme isteyin</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="#vaka"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#vaka');
                }}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/35 bg-white/5 px-6 py-3 text-[0.975rem] font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white hover:text-[#0A1A2B] whitespace-nowrap"
              >
                <span>Örnek çalışmaları inceleyin</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Quick-Index 10 Functions Strip */}
      <nav
        aria-label="10 temel işlev hızlı erişim"
        className="border-b border-[#DCE4EB] bg-white"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-6 sm:py-7">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
            <p className="text-[0.9rem] font-medium text-[#4B5E70]">
              4 aşamada 10 temel işlev · Birini seçin, ayrıntısı açılsın.
            </p>
            <a
              href="#neler"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#neler');
              }}
              className="text-[0.85rem] font-semibold text-[#0A7368] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Tümünü inceleyin
            </a>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {WORK_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelectWork(item.id)}
                  className="group flex h-full w-full items-center justify-between gap-2 rounded-md border border-[#DCE4EB] bg-[#F8FAFC] px-3.5 py-2.5 text-left transition-all duration-150 hover:border-[#0A7368] hover:bg-[#0A7368] hover:text-white cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[0.75rem] font-semibold text-[#0A7368] group-hover:text-[#A7F3E8] shrink-0">
                      {item.num}
                    </span>
                    <span className="text-[0.85rem] font-semibold text-[#0A1A2B] group-hover:text-white leading-tight truncate">
                      {item.nav}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="hidden sm:block h-3.5 w-3.5 shrink-0 text-[#5A6F82] group-hover:text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
