import { ArrowRight } from 'lucide-react';
import { GAINS_ITEMS } from '../data/exportaData';

interface GainsSectionProps {
  onSelectWork: (id: string) => void;
  onSelectSample: (id: string) => void;
  onSelectAnalysis: (tab: 'pazarlar' | 'duranlar' | 'urunler' | 'musteriler' | 'siparisler') => void;
}

export default function GainsSection({
  onSelectWork,
  onSelectSample,
  onSelectAnalysis,
}: GainsSectionProps) {
  const handleAction = (item: (typeof GAINS_ITEMS)[number]) => {
    if (item.kind === 'work' && item.workId) {
      onSelectWork(item.workId);
    } else if (item.kind === 'sample' && item.sampleId) {
      onSelectSample(item.sampleId);
    } else if (item.kind === 'analysis' && item.analysisTab) {
      onSelectAnalysis(item.analysisTab);
    }
  };

  const featured = GAINS_ITEMS.filter((g) => g.featured);
  const secondary = GAINS_ITEMS.filter((g) => !g.featured);

  return (
    <section
      id="kazanc"
      className="border-t border-[#DCE4EB] bg-white py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="kazanc-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[680px] mb-10 sm:mb-14">
          <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">Ne kazanırsınız?</p>
          <h2
            id="kazanc-h"
            className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
          >
            Aynı ekiple daha çok alıcıya ulaşın.
          </h2>
        </div>

        {/* Featured 2-column Bento row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featured.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-[#C6DFDA] bg-[#EAF4F2] p-7 sm:p-9 transition-shadow duration-200 hover:shadow-[0_12px_28px_-16px_rgba(10,115,104,0.22)]"
            >
              <h3 className="font-display text-[1.55rem] sm:text-[1.85rem] font-bold leading-[1.18] text-[#0A1A2B]">
                {item.title}
              </h3>
              <ul className="mt-5 space-y-2.5 text-[0.975rem] text-[#1E3648]">
                {item.items.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[2px] w-3 shrink-0 bg-[#0A7368]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleAction(item)}
                className="mt-auto pt-7 inline-flex items-center gap-2 self-start text-[0.95rem] font-semibold text-[#0A1A2B] underline decoration-[#0A7368] decoration-2 underline-offset-4 transition-colors hover:text-[#0A7368] cursor-pointer"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        {/* Secondary 3-column row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
          {secondary.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-xl border border-[#DCE4EB] bg-white p-7 transition-shadow duration-200 hover:shadow-[0_12px_24px_-16px_rgba(10,26,43,0.14)]"
            >
              <h3 className="font-display text-[1.25rem] sm:text-[1.35rem] font-bold leading-[1.22] text-[#0A1A2B]">
                {item.title}
              </h3>
              <ul className="mt-4 space-y-2 text-[0.9375rem] text-[#455A6E]">
                {item.items.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[2px] w-2.5 shrink-0 bg-[#0A7368]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => handleAction(item)}
                className="mt-auto pt-6 inline-flex items-center gap-2 self-start text-[0.9rem] font-semibold text-[#0A1A2B] underline decoration-[#0A7368] decoration-2 underline-offset-4 transition-colors hover:text-[#0A7368] cursor-pointer"
              >
                <span>{item.cta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
