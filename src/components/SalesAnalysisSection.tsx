import { useState } from 'react';
import { AlertCircle, ArrowRight, ChevronDown, Clock } from 'lucide-react';
import { ANALYSIS_DATA, formatDiffTR, formatTR } from '../data/exportaData';
import { EUROPE_MENA_MAP_SVG } from '../data/svgMaps';

export type AnalysisTabKey =
  | 'pazarlar'
  | 'duranlar'
  | 'urunler'
  | 'musteriler'
  | 'siparisler';

interface SalesAnalysisSectionProps {
  activeTab: AnalysisTabKey;
  onSelectTab: (tab: AnalysisTabKey) => void;
  onChoosePath: (path: 'yeni' | 'mevcut') => void;
}

const TABS: { key: AnalysisTabKey; question: string; summary: string }[] = [
  {
    key: 'pazarlar',
    question: 'Hangi ülkelerde satış düşüyor?',
    summary: 'Romanya’ya satış %48 azaldı',
  },
  {
    key: 'duranlar',
    question: 'Hangi müşteriler yeniden aranmalı?',
    summary: '12 müşteriye bu yıl fatura kesilmedi',
  },
  {
    key: 'urunler',
    question: 'Hangi ürünlerin satış potansiyeli artıyor?',
    summary: 'Mutfak robotlarının satışı %45 arttı',
  },
  {
    key: 'musteriler',
    question: 'Hangi müşterilere bağımlılık yüksek?',
    summary: 'Satışın %53’ü beş müşteriye bağlı',
  },
  {
    key: 'siparisler',
    question: 'Hangi siparişler kontrol edilmeli?',
    summary: '6 siparişin teslim tarihi geçmiş görünüyor',
  },
];

export default function SalesAnalysisSection({
  activeTab,
  onSelectTab,
  onChoosePath,
}: SalesAnalysisSectionProps) {
  const [mapMode, setMapMode] = useState<'volume' | 'change'>('volume');
  const [chartMode, setChartMode] = useState<'total' | 'split'>('total');
  const [methodOpen, setMethodOpen] = useState(false);

  const maxCountry2026 = Math.max(...ANALYSIS_DATA.countries.map((c) => c.usd2026));
  const maxYearTotal = Math.max(...ANALYSIS_DATA.years.map((y) => y.total));
  const maxStopped = Math.max(...ANALYSIS_DATA.stoppedBuyers.map((b) => b.usd2025));

  const sortedByChange = [...ANALYSIS_DATA.countries]
    .map((c) => ({ ...c, diff: c.usd2026 - c.usd2025 }))
    .sort((a, b) => a.diff - b.diff);
  const maxAbsDiff = Math.max(...sortedByChange.map((c) => Math.abs(c.diff)));

  return (
    <section
      id="analiz"
      className="bg-white py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="analiz-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[740px] mb-8">
          <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
            Satış analizi ne işe yarar?
          </p>
          <h2
            id="analiz-h"
            className="font-display text-[clamp(1.9rem,3.1vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
          >
            Geçmiş satışlarınız gelecekteki fırsatları gösterebilir.
          </h2>
          <p className="mt-3 text-[0.98rem] leading-[1.6] text-[#455A6E]">
            Rapor tek başına amaç değil; bulunan her düşüş ve fırsat, doğrudan yeni alıcı
            araştırmasına ve takip ajandasına bağlanır. Aşağıdaki örnek gerçek bir rapordan
            uyarlanmıştır (isim, ülke, ürün, tutar ve adetler değiştirilmiştir).
          </p>
        </div>

        {/* Interactive Report Container */}
        <div className="rounded-2xl border border-[#DCE4EB] bg-white shadow-[0_1px_3px_rgba(10,26,43,0.04),0_20px_48px_-28px_rgba(10,26,43,0.18)] overflow-hidden">
          {/* Report Masthead */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 sm:px-9 py-5 border-b border-[#0A1A2B] bg-[#F8FAFC]">
            <div>
              <h3 className="font-display text-[1.25rem] font-bold text-[#0A1A2B]">
                Satış analizi
              </h3>
              <p className="text-[0.84rem] text-[#5A6F82]">{ANALYSIS_DATA.periodText}</p>
            </div>
            <span className="text-[0.82rem] font-medium text-[#5A6F82]">
              Gerçek bir satış raporundan uyarlandı
            </span>
          </div>

          {/* Five Questions Tab Bar */}
          <div className="px-6 sm:px-9 pt-6">
            <p className="text-[0.85rem] font-semibold text-[#5A6F82] mb-3">
              Kayıtların cevapladığı beş soru
            </p>
            <div
              role="tablist"
              aria-label="Satış analizi soruları"
              className="grid grid-cols-1 lg:grid-cols-5 border-y border-[#0A1A2B] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE4EB]"
            >
              {TABS.map((tab) => {
                const isSelected = tab.key === activeTab;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectTab(tab.key)}
                    className={`relative text-left px-0 lg:px-4 py-3.5 transition-colors cursor-pointer flex flex-col gap-1 ${
                      isSelected ? 'bg-[#EAF4F2]/60' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <b
                      className={`text-[0.86rem] font-bold leading-snug ${
                        isSelected ? 'text-[#0A7368]' : 'text-[#0A1A2B]'
                      }`}
                    >
                      {tab.question}
                    </b>
                    <span
                      className={`text-[0.8rem] leading-snug ${
                        isSelected ? 'text-[#0A5A51]' : 'text-[#5A6F82]'
                      }`}
                    >
                      {tab.summary}
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#0A7368]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Panel Content */}
          <div className="px-6 sm:px-9 py-6">
            {activeTab === 'pazarlar' && (
              <div>
                <h4 className="font-display text-[1.4rem] sm:text-[1.6rem] font-bold text-[#0A1A2B] mb-5">
                  Toplam satış düşerken hangi pazar büyüdü?
                </h4>

                {/* Toggle: Map View */}
                <div className="inline-flex rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5 mb-5">
                  <button
                    type="button"
                    onClick={() => setMapMode('volume')}
                    className={`px-4 py-1.5 text-[0.85rem] font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap ${
                      mapMode === 'volume'
                        ? 'bg-[#0A1A2B] text-white'
                        : 'text-[#3C5064] hover:text-[#0A1A2B]'
                    }`}
                  >
                    Dağılım
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapMode('change')}
                    className={`px-4 py-1.5 text-[0.85rem] font-semibold rounded-[5px] transition-colors cursor-pointer whitespace-nowrap ${
                      mapMode === 'change'
                        ? 'bg-[#0A1A2B] text-white'
                        : 'text-[#3C5064] hover:text-[#0A1A2B]'
                    }`}
                  >
                    2025’e göre değişim
                  </button>
                </div>

                <div className="mb-3">
                  <b className="block font-display text-[1.08rem] font-bold text-[#0A1A2B]">
                    {mapMode === 'volume'
                      ? 'En büyük pazar Romanya, ardından Cezayir ve Irak'
                      : 'Düşüş Romanya’da, büyüme Irak’ta'}
                  </b>
                  <span className="text-[0.85rem] text-[#5A6F82]">
                    {mapMode === 'volume'
                      ? 'Ülkelere satış, 2026, 24 Aralık’a kadar, USD'
                      : 'Fark, USD. 24 Aralık 2026’ya kadarki satıştan 2025’in tamamı çıkarıldı.'}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Vector Map */}
                  <div className="lg:col-span-7">
                    <div
                      className={`eu-map relative rounded-lg border border-[#CBD5DF] bg-white overflow-hidden ${
                        mapMode === 'volume' ? 'mode-volume' : 'mode-change'
                      }`}
                    >
                      <div dangerouslySetInnerHTML={{ __html: EUROPE_MENA_MAP_SVG }} />

                      <div
                        className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ left: '66.67%', top: '47.84%' }}
                      >
                        <span className="text-[0.78rem] sm:text-[0.85rem] font-bold text-[#0A1A2B]">
                          Türkiye
                        </span>
                      </div>

                      {ANALYSIS_DATA.countries.map((c, idx) => {
                        const diff = c.usd2026 - c.usd2025;
                        const labelVal =
                          mapMode === 'volume'
                            ? c.short
                            : `${diff < 0 ? '−' : '+'}${formatTR(Math.round(Math.abs(diff) / 1000))} bin`;
                        return (
                          <div
                            key={c.code}
                            className="hidden sm:block absolute pointer-events-none"
                            style={{ left: `${c.left}%`, top: `${c.top}%` }}
                          >
                            <span className="absolute -left-2.5 -top-2.5 grid h-5 w-5 place-items-center rounded-[2px] border border-[#0A1A2B] bg-white text-[0.7rem] font-mono font-bold text-[#0A1A2B]">
                              {idx + 1}
                            </span>
                            <span
                              className={`absolute whitespace-nowrap rounded-[3px] bg-white/92 px-1.5 py-0.5 text-[0.72rem] leading-tight shadow-xs border border-[#DCE4EB] ${
                                c.side === 'left'
                                  ? 'right-4 -top-4 text-right'
                                  : c.side === 'above'
                                    ? '-top-11 -translate-x-1/2 left-0 text-center'
                                    : 'left-4 -top-4'
                              }`}
                            >
                              <b className="block text-[#0A1A2B] font-semibold">{c.name}</b>
                              <span
                                className={`font-mono ${
                                  mapMode === 'change'
                                    ? diff < 0
                                      ? 'text-[#B43422]'
                                      : 'text-[#0A7368]'
                                    : 'text-[#455A6E]'
                                }`}
                              >
                                {labelVal}
                              </span>
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.8rem] text-[#3C5064]">
                      {mapMode === 'volume' ? (
                        <>
                          <li className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#075047]" />
                            500 bin USD ve üzeri
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#1b9487]" />
                            100–500 bin USD
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#91d7cd]" />
                            100 bin USD altı
                          </li>
                        </>
                      ) : (
                        <>
                          <li className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#0b8477]" />
                            Arttı
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-[2px] bg-[#c2331c]" />
                            Azaldı
                          </li>
                          <li className="text-[#5A6F82]">Açık ton: 100 bin USD altı</li>
                        </>
                      )}
                    </ul>
                  </div>

                  {/* Country Ranking Bars */}
                  <div className="lg:col-span-5">
                    {mapMode === 'volume' ? (
                      <ol className="divide-y divide-[#E7ECF1]">
                        {ANALYSIS_DATA.countries.map((c, idx) => (
                          <li
                            key={c.code}
                            className="grid grid-cols-[20px_86px_1fr_76px] items-center gap-2.5 py-2 text-[0.86rem]"
                          >
                            <span className="font-mono text-[0.75rem] text-[#5A6F82]">
                              {idx + 1}
                            </span>
                            <b className="font-semibold text-[#0A1A2B] truncate">{c.name}</b>
                            <span className="border-l border-[#8FA3B5] h-3 flex items-center">
                              <i
                                className="block h-3 rounded-r-[2px] bg-[#0A8F82]"
                                style={{
                                  width: `${Math.max(2, (c.usd2026 / maxCountry2026) * 100)}%`,
                                }}
                              />
                            </span>
                            <span className="font-mono font-semibold text-right text-[#0A1A2B]">
                              {formatTR(c.usd2026)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ol className="divide-y divide-[#E7ECF1]">
                        {sortedByChange.map((c, idx) => (
                          <li
                            key={c.code}
                            className="grid grid-cols-[20px_1fr_92px] items-center gap-2.5 py-2 text-[0.86rem]"
                          >
                            <span className="font-mono text-[0.75rem] text-[#5A6F82]">
                              {idx + 1}
                            </span>
                            <div>
                              <b className="font-semibold text-[#0A1A2B]">{c.name}</b>
                              {c.note && (
                                <small className="block text-[0.76rem] text-[#5A6F82]">
                                  {c.note}
                                </small>
                              )}
                              <div className="mt-1 h-2 w-full bg-[#F1F5F9] rounded overflow-hidden">
                                <i
                                  className={`block h-full rounded ${
                                    c.diff < 0 ? 'bg-[#C2331C]' : 'bg-[#0A8F82]'
                                  }`}
                                  style={{
                                    width: `${Math.max(4, (Math.abs(c.diff) / maxAbsDiff) * 100)}%`,
                                  }}
                                />
                              </div>
                            </div>
                            <span
                              className={`font-mono font-semibold text-right ${
                                c.diff < 0 ? 'text-[#B43422]' : 'text-[#0A7368]'
                              }`}
                            >
                              {formatDiffTR(c.diff)}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}

                    <p className="mt-4 text-[0.8rem] text-[#5A6F82] leading-relaxed">
                      334.462 USD tutarındaki ihraç kayıtlı satış haritada yok, çünkü varış ülkesi
                      kaydedilmemiş. İhraç kayıtlı satış, malın yurt dışına gönderilmek üzere
                      Türkiye’deki bir ihracatçıya satılmasıdır.
                    </p>
                  </div>
                </div>

                {/* Compact Insight + Slim Annual Chart */}
                <div className="mt-6 pt-6 border-t border-[#DCE4EB] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 space-y-2 text-[0.9rem] leading-relaxed text-[#3C5064]">
                    <p>
                      <b className="text-[#0A1A2B]">Özet:</b> 2026* satışları 2025’in tamamından
                      %17 düşük. Romanya <b className="text-[#B43422]">%48 azalırken</b>, Romanya
                      dışı <b className="text-[#0A7368]">%29 arttı</b> (Irak 9.842 → 184.426 USD).
                    </p>
                    <p className="text-[#0A1A2B] font-medium">
                      <b className="text-[#0A7368]">Aksiyon:</b> Irak’taki büyüme tek alıcıya
                      bağlı; benzer distribütörleri araştırıp Romanya’daki duran alıcıları aramak
                      öncelik.
                    </p>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[0.8rem] font-semibold text-[#5A6F82]">
                        Yıllık faturalanmış satış (USD)
                      </span>
                      <div className="inline-flex rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5">
                        <button
                          type="button"
                          onClick={() => setChartMode('total')}
                          className={`px-2.5 py-1 text-[0.76rem] font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                            chartMode === 'total'
                              ? 'bg-[#0A1A2B] text-white'
                              : 'text-[#3C5064] hover:text-[#0A1A2B]'
                          }`}
                        >
                          Toplam
                        </button>
                        <button
                          type="button"
                          onClick={() => setChartMode('split')}
                          className={`px-2.5 py-1 text-[0.76rem] font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
                            chartMode === 'split'
                              ? 'bg-[#0A1A2B] text-white'
                              : 'text-[#3C5064] hover:text-[#0A1A2B]'
                          }`}
                        >
                          Romanya / dışı
                        </button>
                      </div>
                    </div>

                    {chartMode === 'total' ? (
                      <>
                        <div className="grid grid-cols-4 gap-3 items-end h-[112px] border-b border-[#0A1A2B] pt-4">
                          {ANALYSIS_DATA.years.map((y, idx) => (
                            <div
                              key={y.year}
                              className="flex flex-col items-center justify-end h-full"
                            >
                              <span className="font-mono text-[0.72rem] font-bold text-[#0A1A2B] mb-1">
                                {formatTR(Math.round(y.total / 1000))} bin
                              </span>
                              <div
                                className="w-10 sm:w-12 rounded-t-[2px] transition-all duration-300"
                                style={{
                                  height: `${(y.total / maxYearTotal) * 76}%`,
                                  background:
                                    idx === 3
                                      ? 'repeating-linear-gradient(135deg, #0A8F82 0 4px, #89CFC7 4px 8px)'
                                      : '#0A8F82',
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-4 gap-3 text-center mt-1.5 text-[0.78rem] font-medium text-[#3C5064]">
                          {ANALYSIS_DATA.years.map((y) => (
                            <span key={y.year}>{y.year}</span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="space-y-2.5 text-[0.78rem]">
                        {ANALYSIS_DATA.years.map((y) => (
                          <div
                            key={y.year}
                            className="grid grid-cols-[44px_1fr_76px] items-center gap-2.5"
                          >
                            <b className="font-mono text-[#0A1A2B]">{y.year}</b>
                            <div className="space-y-1">
                              <div className="h-2 bg-[#F1F5F9] rounded-r overflow-hidden">
                                <i
                                  className="block h-full bg-[#0A8F82]"
                                  style={{ width: `${(y.main / 1350000) * 100}%` }}
                                />
                              </div>
                              <div className="h-2 bg-[#F1F5F9] rounded-r overflow-hidden">
                                <i
                                  className="block h-full bg-[#1F5F92]"
                                  style={{ width: `${(y.other / 1350000) * 100}%` }}
                                />
                              </div>
                            </div>
                            <span className="font-mono text-right text-[#455A6E] leading-tight">
                              <b className="block text-[#0A7368]">
                                {formatTR(Math.round(y.main / 1000))}b
                              </b>
                              <span className="block text-[#1F5F92]">
                                {formatTR(Math.round(y.other / 1000))}b
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="mt-2 text-[0.75rem] text-[#5A6F82]">
                      * 24 Aralık 2026’ya kadar. Yeşil: Romanya · Mavi: Romanya dışı.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'duranlar' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <h4 className="font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                    Geçen yıl alan hangi müşteriler bu yıl almadı?
                  </h4>
                  <p className="text-[0.95rem] text-[#3C5064] leading-relaxed">
                    2025’te alım yapan <b>12 müşteriye</b> 2026’da, 24 Aralık’a kadar satış faturası
                    kesilmemiş. Bu müşterilerin 2025 alımının yaklaşık <b>%89’u</b> Romanya’daki
                    dört müşteriden geliyordu.
                  </p>
                  <p className="text-[0.95rem] text-[#3C5064] leading-relaxed">
                    Yalnız toplam satışa bakılırsa alımı duran müşteri gözden kaçabilir. Fatura
                    kesilmemiş olması, müşterinin kaybedildiği anlamına gelmez.
                  </p>
                  <p className="text-[0.95rem] font-semibold text-[#0A7368] leading-relaxed">
                    Önce bu dört müşterinin son tekliflerini ve yazışmalarını okuyalım. Arayıp
                    talepte, stokta, fiyatta ya da teslim süresinde ne değiştiğini soralım.
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <b className="block font-display text-[1.05rem] font-bold text-[#0A1A2B]">
                      Romanya’daki dört müşteri
                    </b>
                    <span className="text-[0.82rem] text-[#5A6F82]">
                      2025 faturalanmış satış, USD
                    </span>
                    <ul className="mt-4 divide-y divide-[#E7ECF1]">
                      {ANALYSIS_DATA.stoppedBuyers.map((b) => (
                        <li
                          key={b.id}
                          className="grid grid-cols-[84px_1fr_92px] items-center gap-3 py-3 text-[0.9rem]"
                        >
                          <b className="text-[#0A1A2B]">{b.id}</b>
                          <span className="border-l border-[#8FA3B5]">
                            <i
                              className="block h-4 rounded-r-[2px] bg-[#0A8F82]"
                              style={{ width: `${(b.usd2025 / maxStopped) * 100}%` }}
                            />
                          </span>
                          <span className="font-mono font-semibold text-right text-[#0A1A2B]">
                            {formatTR(b.usd2025)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[0.82rem] text-[#5A6F82]">
                      Dördünün 2025 toplamı 964.779 USD. Geçen yılın satışıdır, yeni sipariş
                      değildir.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#DCE4EB]">
                    <p className="text-[0.86rem] font-semibold text-[#0A1A2B] mb-2">
                      Daha önce alımı duran pazarlardan örnekler (2023 sonrası)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {ANALYSIS_DATA.stoppedAfter2023.map((ex) => (
                        <div
                          key={ex.name}
                          className="rounded-lg border border-[#DCE4EB] bg-[#F8FAFC] px-4 py-3"
                        >
                          <span className="block text-[0.82rem] text-[#5A6F82]">{ex.name}</span>
                          <b className="font-mono text-[1rem] text-[#0A1A2B]">
                            {formatTR(ex.usd)} USD
                          </b>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'urunler' && (
              <div className="space-y-6">
                <h4 className="font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                  Hangi ürünlerin satış potansiyeli artıyor?
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ANALYSIS_DATA.productGroups.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-lg border border-[#DCE4EB] bg-[#F8FAFC] p-5"
                    >
                      <span className="text-[0.84rem] text-[#5A6F82]">{g.id}</span>
                      <div className="mt-1 flex items-baseline gap-3">
                        <b className="font-mono text-[1.45rem] text-[#0A1A2B]">
                          {formatTR(g.usd2026)} USD
                        </b>
                        <span
                          className={`font-mono text-[0.9rem] font-semibold ${
                            g.usdChange.startsWith('+') ? 'text-[#0A7368]' : 'text-[#B43422]'
                          }`}
                        >
                          {g.usdChange}
                        </span>
                      </div>
                      <span className="text-[0.8rem] text-[#5A6F82]">
                        2025: {formatTR(g.usd2025)} USD
                        {g.unitChange ? ` · Adet değişimi ${g.unitChange}` : ''}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[0.8rem] text-[#5A6F82]">
                  Öne çıkan iki ürün grubu ve seçili dört ürün gösterilmektedir; kalan 414.551 USD
                  diğer ürün gruplarına aittir.
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-[0.9rem] border-collapse">
                    <thead className="border-b border-[#0A1A2B] text-[#5A6F82] text-[0.8rem]">
                      <tr>
                        <th className="text-left py-2.5 pr-4">Ürün</th>
                        <th className="text-right py-2.5 px-3">2025 Adet</th>
                        <th className="text-right py-2.5 px-3">2026 Adet</th>
                        <th className="text-right py-2.5 px-3">2026 USD</th>
                        <th className="text-right py-2.5 pl-3">Fark (USD)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7ECF1]">
                      {ANALYSIS_DATA.products.map((p) => (
                        <tr key={p.id}>
                          <th className="text-left font-semibold py-3 pr-4 text-[#0A1A2B]">
                            {p.id}
                          </th>
                          <td className="text-right font-mono py-3 px-3 text-[#455A6E]">
                            {formatTR(p.units2025)}
                          </td>
                          <td className="text-right font-mono py-3 px-3 text-[#0A1A2B]">
                            {formatTR(p.units2026)}
                          </td>
                          <td className="text-right font-mono py-3 px-3 font-semibold text-[#0A1A2B]">
                            {formatTR(p.usd2026)}
                          </td>
                          <td
                            className={`text-right font-mono py-3 pl-3 font-semibold ${
                              p.diff >= 0 ? 'text-[#0A7368]' : 'text-[#B43422]'
                            }`}
                          >
                            {formatDiffTR(p.diff)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'musteriler' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <h4 className="font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                    Satış kaç müşteriye bağlı?
                  </h4>
                  <p className="text-[0.96rem] text-[#3C5064] leading-relaxed">
                    2026’da 24 Aralık’a kadar <b>ilk beş müşterinin satıştaki payı %53.</b>
                  </p>
                  <p className="text-[0.96rem] text-[#3C5064] leading-relaxed">
                    Satışın yarısından fazlası beş müşteriye bağlı. Biri alımını azaltırsa yıl sonu
                    rakamı bundan hemen etkilenir.
                  </p>
                  <p className="text-[0.96rem] font-semibold text-[#0A7368] leading-relaxed">
                    Eski müşterileri son alım tarihine ve tutarına göre sıralayalım. Önce uzun
                    süredir almayanları arayalım, sonra aynı pazarda yeni aday araştıralım.
                  </p>
                </div>

                <div className="lg:col-span-6 rounded-xl border border-[#DCE4EB] bg-[#F8FAFC] p-6">
                  <b className="block font-display text-[1.05rem] font-bold text-[#0A1A2B] mb-1">
                    Satıştaki pay
                  </b>
                  <span className="text-[0.82rem] text-[#5A6F82]">
                    2026, 24 Aralık’a kadar, yüzde
                  </span>
                  <div className="mt-5 flex h-9 gap-1 rounded overflow-hidden">
                    <i className="bg-[#0A8F82]" style={{ width: '53%' }} />
                    <i className="bg-[#CBD7E1] flex-1" />
                  </div>
                  <div className="mt-3 flex justify-between text-[0.9rem] font-semibold text-[#0A1A2B]">
                    <span>İlk 5 müşteri · %53</span>
                    <span className="text-[#5A6F82]">Diğer müşteriler · %47</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'siparisler' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-5">
                  <h4 className="font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                    Hangi siparişler kontrol edilmeli?
                  </h4>
                  <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { l: 'Açık sipariş', v: String(ANALYSIS_DATA.openOrders.orders) },
                      { l: 'Tarihi geçen', v: String(ANALYSIS_DATA.openOrders.pastDue), warn: true },
                      { l: 'Toplam adet', v: formatTR(ANALYSIS_DATA.openOrders.units) },
                      { l: 'Tutar (USD)', v: formatTR(ANALYSIS_DATA.openOrders.usd) },
                    ].map((st) => (
                      <div key={st.l} className="rounded-lg border border-[#DCE4EB] bg-[#F8FAFC] p-3.5">
                        <dt className="text-[0.76rem] text-[#5A6F82]">{st.l}</dt>
                        <dd
                          className={`font-mono text-[1.2rem] font-bold mt-0.5 ${
                            st.warn ? 'text-[#B43422]' : 'text-[#0A1A2B]'
                          }`}
                        >
                          {st.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-[0.94rem] text-[#3C5064] leading-relaxed flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 mt-[3px] shrink-0 text-[#B43422]" />
                    <span>
                      Örnek kontrol: {ANALYSIS_DATA.openOrders.due} teslim tarihli sipariş{' '}
                      {ANALYSIS_DATA.openOrders.opened} itibarıyla hâlâ açık görünüyor. Sevk
                      edildiyse kayıt kapatılmalı, beklemedeyse alıcı bilgilendirilmeli.
                    </span>
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-[0.84rem] font-semibold text-[#5A6F82] mb-3">
                    12 açık siparişin durum haritası
                  </p>
                  <div className="grid grid-cols-6 gap-2 max-w-[420px]">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const late = i < 6;
                      return (
                        <div
                          key={i}
                          className={`aspect-[1.45] grid place-items-center rounded border text-[0.75rem] font-mono font-semibold ${
                            late
                              ? 'border-[#B43422] bg-[#FDF2F0] text-[#B43422]'
                              : 'border-[#9FB0BF] bg-white text-[#3C5064]'
                          }`}
                        >
                          {late ? <Clock className="h-3.5 w-3.5" /> : i + 1}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.82rem] text-[#455A6E]">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-3.5 w-3.5 rounded border border-[#B43422] bg-[#FDF2F0]" />
                      6 sipariş · teslim tarihi geçmiş
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-3.5 w-3.5 rounded border border-[#9FB0BF] bg-white" />
                      6 sipariş · takvimde
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Expandable Methodology Note */}
            <div className="mt-6 pt-4 border-t border-[#DCE4EB]">
              <button
                type="button"
                aria-expanded={methodOpen}
                onClick={() => setMethodOpen((v) => !v)}
                className="flex w-full min-h-[42px] items-center justify-between gap-4 py-1 text-left text-[0.86rem] font-semibold text-[#0A1A2B] hover:text-[#0A7368] cursor-pointer"
              >
                <span>Rakamlar nasıl hesaplandı? (Anonimleştirilmiş örnek)</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#0A7368] transition-transform duration-150 ${
                    methodOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {methodOpen && (
                <div className="pt-2 pb-1 text-[0.84rem] text-[#455A6E] space-y-1.5 max-w-[75ch]">
                  <p>
                    Tüm tutarlar faturalanmış satış kayıtları üzerinden USD bazında
                    karşılaştırılmıştır. 2026 yılı verisi 24 Aralık 2026 tarihine kadar kesilen
                    faturaları kapsar; diğer yıllar tam yıldır.
                  </p>
                  <p>
                    Ülke dağılımında varış ülkesi kayıtlı olan doğrudan ihracat faturaları
                    haritaya işlenmiştir; 2025 toplamında bu 9 ülke dışında kalan 397.900 USD diğer
                    ülkelere ve ihraç kayıtlı satışlara aittir. Firma tanınmasın diye isim, ülke,
                    ürün, tutar ve adetler değiştirilmiştir.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between px-6 sm:px-9 py-2.5 bg-[#F8FAFC] border-t border-[#DCE4EB] text-[0.76rem] font-mono text-[#5A6F82]">
            <span>Satis_analizi.pdf</span>
            <span>1 / 1</span>
          </div>
        </div>

        {/* Decision Strip */}
        <div className="mt-7 rounded-xl border border-[#DCE4EB] bg-[#F8FAFC] p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <h3 className="font-display text-[1.35rem] sm:text-[1.5rem] font-bold text-[#0A1A2B]">
              Hangisi önce işinize yarar?
            </h3>
            <p className="mt-1.5 text-[0.92rem] text-[#455A6E]">
              Geçmiş satışlarınız varsa oradan başlayabiliriz. Yeni bir pazara girmek istiyorsanız
              ürününüzü ve hedef ülkenizi konuşalım.
            </p>
          </div>
          <div className="lg:col-span-5 grid gap-2.5">
            <button
              type="button"
              onClick={() => onChoosePath('yeni')}
              className="flex min-h-[46px] w-full items-center justify-between gap-4 rounded-md bg-[#0A7368] px-5 py-2.5 text-[0.9rem] font-semibold text-white hover:bg-[#085A51] transition-colors cursor-pointer"
            >
              <span>Yeni müşteri arıyorum</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onChoosePath('mevcut')}
              className="flex min-h-[46px] w-full items-center justify-between gap-4 rounded-md border border-[#0A1A2B] bg-white px-5 py-2.5 text-[0.9rem] font-semibold text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white transition-colors cursor-pointer"
            >
              <span>Mevcut müşterilerimi analiz etmek istiyorum</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
