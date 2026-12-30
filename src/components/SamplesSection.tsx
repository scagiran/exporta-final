import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSpreadsheet,
  FileText,
  Mail,
} from 'lucide-react';
import {
  FRENCH_BUYERS,
  SAMPLE_TABS,
  type SampleMeta,
} from '../data/exportaData';
import { RAW_SAMPLES } from '../data/samplesRaw';
import { FRANCE_MAP_SVG } from '../data/svgMaps';

interface SamplesSectionProps {
  activeSampleId: string;
  onSelectSample: (id: string) => void;
  onSelectWork: (workId: string) => void;
  onChoosePath: (path: 'yeni' | 'mevcut') => void;
  onRequestSimilar: (processLabel: string) => void;
}

function getFormatStyle(ext: string) {
  switch (ext) {
    case 'xlsx':
      return {
        label: 'XLSX',
        accent: 'text-[#145B43]',
        soft: 'bg-[#E8F4EE]',
        Icon: FileSpreadsheet,
      };
    case 'docx':
      return {
        label: 'DOCX',
        accent: 'text-[#1F4E79]',
        soft: 'bg-[#EAF1F8]',
        Icon: FileText,
      };
    case 'e-posta':
      return {
        label: 'E-POSTA',
        accent: 'text-[#0A7368]',
        soft: 'bg-[#EAF4F2]',
        Icon: Mail,
      };
    default:
      return {
        label: 'PDF',
        accent: 'text-[#0A1A2B]',
        soft: 'bg-[#EEF2F6]',
        Icon: FileText,
      };
  }
}

/** Native modern interactive Excel Buyer List + France Map */
function NativeBuyerListView() {
  const [filter, setFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'X'>('ALL');
  const activeRows =
    filter === 'ALL'
      ? FRENCH_BUYERS.filter((b) => b.grade !== 'X')
      : FRENCH_BUYERS.filter((b) => b.grade === filter);
  const eliminatedRows = FRENCH_BUYERS.filter((b) => b.grade === 'X');

  const pins = [
    { name: 'Lille', left: '53%', top: '10%', grade: 'A' },
    { name: 'Paris', left: '49%', top: '26%', grade: 'B', leftLabel: true },
    { name: 'Strazburg', left: '84%', top: '29%', grade: 'B', leftLabel: true },
    { name: 'Nantes', left: '22%', top: '42%', grade: 'B' },
    { name: 'Lyon', left: '66%', top: '57%', grade: 'A' },
    { name: 'Toulouse', left: '41%', top: '76%', grade: 'C' },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[260px_minmax(0,1fr)] gap-8 items-start">
      {/* Left: France Geographic Map */}
      <figure className="rounded-xl border border-[#DCE4EB] bg-white p-5">
        <figcaption className="text-[0.82rem] font-semibold text-[#0A1A2B] mb-3">
          Adayların Fransa’daki şehirleri
        </figcaption>
        <div className="sample-doc">
          <div className="fr-map mx-auto">
            <div dangerouslySetInnerHTML={{ __html: FRANCE_MAP_SVG }} />
            {pins.map((p) => (
              <i
                key={p.name}
                data-at={p.name.toLowerCase()}
                className={`is-${p.grade}`}
                style={{ left: p.left, top: p.top }}
              >
                <span className={p.leftLabel ? '!left-auto !right-2.5' : ''}>{p.name}</span>
              </i>
            ))}
          </div>
          <ul className="grades mt-4 pt-3 border-t border-[#E7ECF1] text-[0.78rem]">
            <li>
              <i className="is-A" />
              <span>A · Öncelikli (2 firma)</span>
            </li>
            <li>
              <i className="is-B" />
              <span>B · Eksik bilgi var (3 firma)</span>
            </li>
            <li>
              <i className="is-C" />
              <span>C · Şimdilik bekler (1 firma)</span>
            </li>
          </ul>
        </div>
      </figure>

      {/* Right: Interactive Excel Sheet */}
      <div className="rounded-xl border border-[#C5CFD8] bg-white overflow-hidden shadow-[0_12px_32px_-20px_rgba(10,26,43,0.18)]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#145B43] text-white">
          <b className="font-mono text-[0.84rem] font-semibold">
            Aday_alici_listesi_Fransa.xlsx
          </b>
          <span className="text-[0.78rem] text-white/85">Temsili örnek</span>
        </div>

        {/* Live Filter Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#F4F7F9] border-b border-[#DCE4EB]">
          <div className="inline-flex flex-wrap rounded-md border border-[#CBD5DF] bg-white p-0.5">
            {[
              { k: 'ALL' as const, label: 'Adaylar (6)' },
              { k: 'A' as const, label: 'A (2)' },
              { k: 'B' as const, label: 'B (3)' },
              { k: 'C' as const, label: 'C (1)' },
              { k: 'X' as const, label: 'Elenen (3)' },
            ].map((opt) => (
              <button
                key={opt.k}
                type="button"
                aria-pressed={filter === opt.k}
                onClick={() => setFilter(opt.k)}
                className={`px-3 py-1 text-[0.8rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                  filter === opt.k
                    ? 'bg-[#145B43] text-white'
                    : 'text-[#3C5064] hover:text-[#0A1A2B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="text-[0.76rem] text-[#5A6F82]">Fransa · çelik giriş kapısı</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-[0.86rem] border-collapse">
            <thead className="bg-[#E6F2ED] text-[#0A1A2B] border-b border-[#C5CFD8]">
              <tr>
                <th className="text-left font-semibold px-4 py-2.5 w-[230px]">Aday profili</th>
                <th className="text-left font-semibold px-3 py-2.5 w-[120px]">Firma tipi</th>
                <th className="text-center font-semibold px-3 py-2.5 w-[76px]">Sınıf</th>
                <th className="text-left font-semibold px-3 py-2.5">Değerlendirme</th>
                <th className="text-left font-semibold px-4 py-2.5 w-[200px]">
                  Önerilen sonraki adım
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4EBF0]">
              {activeRows.map((row) => (
                <tr key={row.id} className={row.grade === 'X' ? 'bg-[#FDF5F3]/60' : 'hover:bg-[#F8FAFC]'}>
                  <th className="text-left font-semibold px-4 py-3 text-[#0A1A2B]">
                    {row.label}
                  </th>
                  <td className="px-3 py-3 text-[#455A6E]">{row.type}</td>
                  <td className="px-3 py-3 text-center">
                    <span
                      className={`inline-block font-mono text-[0.78rem] font-bold px-2.5 py-0.5 rounded ${
                        row.grade === 'A'
                          ? 'bg-[#D2EBDC] text-[#0D4A2D]'
                          : row.grade === 'B'
                            ? 'bg-[#FEF1C4] text-[#6B4C00]'
                            : row.grade === 'C'
                              ? 'bg-[#E8EDF2] text-[#3C5064]'
                              : 'bg-[#FBEAE6] text-[#B43422]'
                      }`}
                    >
                      {row.grade === 'X' ? 'Elendi' : row.grade}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-[#3C5064] leading-snug">{row.summary}</td>
                  <td className="px-4 py-3 font-medium text-[#0A1A2B] leading-snug">
                    {row.nextStep}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filter === 'ALL' && (
          <div className="border-t border-[#CBD5DF] bg-[#F8FAFC] px-4 py-3">
            <p className="text-[0.78rem] font-bold text-[#0A1A2B] mb-1.5">
              Listeye alınmayan ve otomatik elenen 3 firma
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[0.78rem] text-[#4B5E70]">
              {eliminatedRows.map((x) => (
                <li key={x.id} className="leading-snug">
                  <b className="text-[#B43422]">{x.label}:</b> {x.summary}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between px-4 py-2 bg-[#F3F6F8] border-t border-[#C5CFD8] text-[0.78rem]">
          <span className="font-semibold text-[#145B43] bg-white px-3 py-1 rounded-t border-b-2 border-[#145B43]">
            Fransa
          </span>
          <span className="text-[#5A6F82]">Canlı filtreli önizleme</span>
        </div>
      </div>
    </div>
  );
}

/** Native modern interactive Bilingual Reply Draft */
function NativeReplyDraftView() {
  const [certChoice, setCertChoice] = useState<'none' | 'has' | 'missing'>('none');
  const [sentDemo, setSentDemo] = useState(false);

  return (
    <div className="max-w-[920px] mx-auto rounded-xl border border-[#C5CFD8] bg-white overflow-hidden shadow-[0_12px_32px_-20px_rgba(10,26,43,0.18)]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#F1F5F9] border-b border-[#DCE4EB] text-[0.84rem]">
        <b className="text-[#0A1A2B]">Gelen soruya cevap taslağı · Fransızca + Türkçe</b>
        <span className="text-[#5A6F82]">Temsili e-posta</span>
      </div>

      <dl className="divide-y divide-[#E7ECF1] text-[0.86rem]">
        <div className="grid grid-cols-[72px_1fr] gap-3 px-5 py-2.5">
          <dt className="text-[#5A6F82]">Kime</dt>
          <dd className="font-semibold text-[#0A1A2B]">Lyon · Kapı Distribütörü (Fransa)</dd>
        </div>
        <div className="grid grid-cols-[72px_1fr] gap-3 px-5 py-2.5">
          <dt className="text-[#5A6F82]">Konu</dt>
          <dd className="font-medium text-[#0A1A2B]">
            Re: Portes en acier fabriquées en Turquie
          </dd>
        </div>
      </dl>

      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-[#DCE4EB]">
        <div>
          <p className="text-[0.76rem] font-semibold text-[#0A7368] mb-2">
            Alıcıya gidecek metin (Fransızca)
          </p>
          <div className="space-y-3 text-[0.9rem] leading-[1.6] text-[#1D3247]">
            <p>Bonjour,</p>
            <p>
              Merci pour votre réponse rapide. Nous vous transmettons ci-joint le catalogue de
              notre gamme de portes d’entrée en acier ainsi que les rapports d’essai disponibles.
            </p>
            <p
              className={`rounded px-2.5 py-2 text-[0.86rem] ${
                certChoice === 'none'
                  ? 'bg-[#FDF2F0] border border-[#B43422]/40 text-[#8A2416]'
                  : certChoice === 'has'
                    ? 'bg-[#EAF4F2] border border-[#0A7368]/30 text-[#0A5A51]'
                    : 'bg-[#FEF6DC] border border-[#D3A729]/40 text-[#664A00]'
              }`}
            >
              {certChoice === 'none' &&
                '[Sizin kararınız bekleniyor: Yangın dayanım belgesi durumu]'}
              {certChoice === 'has' &&
                'Nos modèles coupe-feu disposent de leur rapport d’essai à jour, joint à ce message.'}
              {certChoice === 'missing' &&
                'Pour les modèles coupe-feu, le certificat est en cours de finalisation ; nous pouvons démarrer immédiatement avec notre série d’entrée standard.'}
            </p>
            <p>Restant à votre disposition, bien cordialement.</p>
          </div>
        </div>

        <div className="md:pl-6 md:border-l md:border-[#DCE4EB]">
          <p className="text-[0.76rem] font-semibold text-[#5A6F82] mb-2">Türkçe karşılığı</p>
          <div className="space-y-3 text-[0.9rem] leading-[1.6] text-[#4B5E70]">
            <p>Merhaba,</p>
            <p>
              Hızlı yanıtınız için teşekkür ederiz. Çelik giriş kapısı kataloğumuzu ve mevcut test
              raporlarımızı ekte paylaşıyoruz.
            </p>
            <p className="rounded px-2.5 py-2 bg-[#F4F7F9] text-[0.86rem] text-[#3C5064]">
              {certChoice === 'none' &&
                'Eksik bilgi seçilmeden mesaj onaya açılmaz.'}
              {certChoice === 'has' &&
                'Yangına dayanıklı modellerimizin güncel test raporu bu e-postaya eklenmiştir.'}
              {certChoice === 'missing' &&
                'Yangına dayanıklı seride belge süreci tamamlanıyor; standart giriş kapısı serimizle hemen başlayabiliriz.'}
            </p>
            <p>İyi çalışmalar dileriz.</p>
          </div>
        </div>
      </div>

      {/* Interactive decision control */}
      <div className="px-5 py-4 bg-[#F8FAFC] border-t border-[#DCE4EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-[0.82rem] font-semibold text-[#0A1A2B]">
            Yangın dayanım belgesi eklenecek mi?
          </p>
          <div className="inline-flex rounded-md border border-[#CBD5DF] bg-white p-0.5">
            <button
              type="button"
              onClick={() => {
                setCertChoice('has');
                setSentDemo(false);
              }}
              className={`px-3 py-1 text-[0.8rem] font-semibold rounded-[5px] cursor-pointer ${
                certChoice === 'has'
                  ? 'bg-[#0A7368] text-white'
                  : 'text-[#3C5064] hover:text-[#0A1A2B]'
              }`}
            >
              Belge hazır
            </button>
            <button
              type="button"
              onClick={() => {
                setCertChoice('missing');
                setSentDemo(false);
              }}
              className={`px-3 py-1 text-[0.8rem] font-semibold rounded-[5px] cursor-pointer ${
                certChoice === 'missing'
                  ? 'bg-[#0A1A2B] text-white'
                  : 'text-[#3C5064] hover:text-[#0A1A2B]'
              }`}
            >
              Belge eksik (alternatif öner)
            </button>
          </div>
        </div>

        <button
          type="button"
          disabled={certChoice === 'none'}
          onClick={() => setSentDemo((v) => !v)}
          className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md px-5 py-2 text-[0.86rem] font-semibold whitespace-nowrap transition-colors ${
            certChoice === 'none'
              ? 'bg-[#DCE4EB] text-[#647788] cursor-not-allowed'
              : sentDemo
                ? 'border border-[#0A7368] bg-[#EAF4F2] text-[#0A5A51] cursor-pointer'
                : 'bg-[#0A7368] text-white hover:bg-[#085A51] cursor-pointer'
          }`}
        >
          {sentDemo ? (
            <>
              <Check className="h-4 w-4" />
              <span>Onaylandı (örnek)</span>
            </>
          ) : (
            <span>Taslağı onayla</span>
          )}
        </button>
      </div>
    </div>
  );
}

/** Native modern enterprise Proforma Invoice */
function NativeProformaView() {
  return (
    <div className="max-w-[860px] mx-auto rounded-xl border border-[#DCE4EB] bg-white p-6 sm:p-10 shadow-[0_14px_36px_-20px_rgba(10,26,43,0.18)]">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b-2 border-[#145B43]">
        <div>
          <p className="font-display text-[1.25rem] font-bold text-[#0A1A2B]">
            Örnek Üretici A.Ş.
          </p>
          <p className="text-[0.82rem] text-[#5A6F82]">
            Organize Sanayi Bölgesi · Kayseri, Türkiye
          </p>
        </div>
        <div className="text-left sm:text-right">
          <p className="font-display text-[1.35rem] font-bold text-[#145B43] tracking-tight">
            PROFORMA FATURA
          </p>
          <p className="font-mono text-[0.78rem] text-[#5A6F82]">
            No: PF-2026-014 · 12 Ocak 2026
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 text-[0.86rem]">
        <div>
          <p className="text-[0.74rem] font-semibold text-[#145B43] uppercase tracking-wide mb-1">
            Alıcı / Consignee
          </p>
          <p className="font-bold text-[#0A1A2B]">Lyon · Kapı Distribütörü</p>
          <p className="text-[#4B5E70]">Fransa · Temsili alıcı kaydı</p>
        </div>
        <dl className="space-y-1.5">
          <div className="flex justify-between gap-4">
            <dt className="text-[#5A6F82]">Teslim şekli</dt>
            <dd className="font-semibold text-[#0A1A2B]">FOB Mersin</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#5A6F82]">Ödeme</dt>
            <dd className="font-semibold text-[#0A1A2B]">%30 avans · %70 yükleme öncesi</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#5A6F82]">Geçerlilik</dt>
            <dd className="font-semibold text-[#0A1A2B]">20 iş günü</dd>
          </div>
        </dl>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-[0.86rem] border-collapse">
          <thead className="bg-[#145B43] text-white">
            <tr>
              <th className="text-left font-semibold px-4 py-2.5">Ürün açıklaması</th>
              <th className="text-right font-semibold px-3 py-2.5">Adet</th>
              <th className="text-right font-semibold px-3 py-2.5">Birim (USD)</th>
              <th className="text-right font-semibold px-4 py-2.5">Toplam (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE4EB]">
            <tr>
              <td className="px-4 py-3">
                <b className="text-[#0A1A2B]">Çelik giriş kapısı · Model A</b>
                <span className="block text-[0.76rem] text-[#5A6F82]">
                  Standart seri · 90×205 cm · CE / test raporu mevcut
                </span>
              </td>
              <td className="text-right font-mono px-3 py-3">260</td>
              <td className="text-right font-mono px-3 py-3">112,00</td>
              <td className="text-right font-mono font-semibold px-4 py-3">29.120,00</td>
            </tr>
            <tr>
              <td className="px-4 py-3">
                <b className="text-[#0A1A2B]">Çelik giriş kapısı · Model B</b>
                <span className="block text-[0.76rem] text-[#5A6F82]">
                  Ek güvenlik kilidi · 90×205 cm
                </span>
              </td>
              <td className="text-right font-mono px-3 py-3">152</td>
              <td className="text-right font-mono px-3 py-3">118,79</td>
              <td className="text-right font-mono font-semibold px-4 py-3">18.056,00</td>
            </tr>
          </tbody>
          <tfoot className="bg-[#E6F2ED] border-t-2 border-[#145B43]">
            <tr>
              <th className="text-left font-bold px-4 py-3 text-[#0A1A2B]" colSpan={1}>
                Genel Toplam (FOB Mersin)
              </th>
              <td className="text-right font-mono font-bold px-3 py-3">412</td>
              <td className="px-3 py-3" />
              <td className="text-right font-mono font-bold text-[#145B43] px-4 py-3 text-[1rem]">
                47.176,00 USD
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="mt-5 pt-4 border-t border-[#E7ECF1] flex flex-wrap items-center justify-between gap-3 text-[0.82rem] text-[#4B5E70]">
        <span className="inline-flex items-center gap-1.5 text-[#0A7368] font-medium">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Yangına dayanıklı seri belge tamamlanana kadar bu teklife dahil edilmemiştir.</span>
        </span>
        <span className="font-mono text-[#5A6F82]">Sayfa 1 / 1</span>
      </div>
    </div>
  );
}

export default function SamplesSection({
  activeSampleId,
  onSelectSample,
  onSelectWork,
  onChoosePath,
  onRequestSimilar,
}: SamplesSectionProps) {
  const activeIdx = Math.max(
    0,
    SAMPLE_TABS.findIndex((t) => t.id === activeSampleId)
  );
  const activeMeta: SampleMeta = SAMPLE_TABS[activeIdx];
  const prevMeta = activeIdx > 0 ? SAMPLE_TABS[activeIdx - 1] : null;
  const nextMeta = activeIdx < SAMPLE_TABS.length - 1 ? SAMPLE_TABS[activeIdx + 1] : null;

  const rawSample =
    RAW_SAMPLES.find((s) => s.id === activeSampleId) || RAW_SAMPLES[0];

  const activeFormat = getFormatStyle(activeMeta.ext);
  const ActiveIcon = activeFormat.Icon;

  const handleDocClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute('href')?.slice(1);
    if (!hash) return;
    e.preventDefault();
    const isWork = SAMPLE_TABS.some((s) => s.workId === hash);
    if (isWork) {
      onSelectWork(hash);
    }
  };

  const renderSampleBody = () => {
    if (activeMeta.id === 'alici') return <NativeBuyerListView />;
    if (activeMeta.id === 'mesaj') return <NativeReplyDraftView />;
    if (activeMeta.id === 'teklif') return <NativeProformaView />;
    return (
      <div
        onClick={handleDocClick}
        className={`sample-doc ${rawSample.isAlici ? 'has-map' : ''} grid grid-cols-1 xl:grid-cols-[290px_minmax(0,1fr)] gap-8 xl:gap-10 items-start`}
        dangerouslySetInnerHTML={{ __html: rawSample.html }}
      />
    );
  };

  return (
    <section
      id="vaka"
      className="bg-[#F4F7F9] border-b border-[#DCE4EB] py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="vaka-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
              Bu işlerin sonunda masanıza ne gelir? · Yukarıdaki 10 işlevle birebir aynı sıra
            </p>
            <h2
              id="vaka-h"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
            >
              Sistemin hazırladığı dosyalara bakın.
            </h2>
          </div>
          <div className="lg:col-span-5 text-[0.975rem] leading-[1.6] text-[#455A6E] space-y-1.5">
            <p>
              Bir dosya seçin; önce 3 satırda <b>sorunu, bulguyu ve sonraki adımı</b>, hemen
              altında ise belgenin kendisini inceleyin.
            </p>
            <p className="text-[0.875rem] text-[#5A6F82]">
              Dosyalardaki firma, alıcı, fiyat ve rakamlar temsilidir.
            </p>
          </div>
        </div>

        {/* Unified Modern Document Index Grid + Showcase Stage */}
        <div className="rounded-2xl border border-[#D4DEE7] bg-white overflow-hidden shadow-[0_20px_54px_-28px_rgba(10,26,43,0.18)]">
          {/* Architectural 5x2 File Index Grid (hairline divided, zero floating pills) */}
          <div
            role="tablist"
            aria-label="Örnek dosyalar"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[#E1E8EE] border-b border-[#D4DEE7]"
          >
            {SAMPLE_TABS.map((sample) => {
              const isSelected = sample.id === activeMeta.id;
              const fmt = getFormatStyle(sample.ext);
              const ItemIcon = fmt.Icon;
              return (
                <button
                  key={sample.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSample(sample.id)}
                  className={`group relative flex flex-col justify-between gap-2 p-4 sm:p-[18px] text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0A7368] ${
                    isSelected
                      ? 'bg-[#0A1A2B] text-white'
                      : 'bg-white text-[#0A1A2B] hover:bg-[#F5F9FC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-mono text-[0.74rem] font-bold tabular-nums ${
                        isSelected ? 'text-[#7FE8D8]' : 'text-[#0A7368]'
                      }`}
                    >
                      {sample.num}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[0.68rem] font-semibold uppercase tracking-wide ${
                        isSelected ? 'text-white/75' : fmt.accent
                      }`}
                    >
                      <ItemIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{fmt.label}</span>
                    </span>
                  </div>

                  <div>
                    <span
                      className={`block font-display text-[0.94rem] font-bold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#0A1A2B] group-hover:text-[#0A7368]'
                      }`}
                    >
                      {sample.title}
                    </span>
                    <span
                      className={`block text-[0.75rem] leading-snug mt-0.5 ${
                        isSelected ? 'text-[#A9BDCE]' : 'text-[#5A6F82]'
                      }`}
                    >
                      {sample.stage}
                    </span>
                  </div>

                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#2DD4BF]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Showcase Toolbar with Direct Conversion CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 bg-white border-b border-[#E6ECF1]">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${activeFormat.soft} ${activeFormat.accent}`}
              >
                <ActiveIcon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.86rem] font-semibold text-[#0A1A2B] truncate">
                  {activeMeta.fileName}
                </p>
                <p className="text-[0.77rem] text-[#5A6F82] truncate tabular-nums">
                  {activeMeta.num} / 10 · {activeMeta.stage} · Temsili örnek
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onRequestSimilar(activeMeta.inquiryLabel)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0A7368] px-4 py-1.5 text-[0.82rem] font-semibold text-white hover:bg-[#085A51] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Kendi ürünüm için benzerini isteyin</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectWork(activeMeta.workId)}
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#DCE4EB] bg-white px-3.5 py-1.5 text-[0.82rem] font-semibold text-[#0A1A2B] hover:border-[#0A7368] hover:text-[#0A7368] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>İşlev</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <div className="inline-flex items-center rounded-lg border border-[#DCE4EB] bg-[#F8FAFC] p-0.5">
                <button
                  type="button"
                  disabled={!prevMeta}
                  onClick={() => prevMeta && onSelectSample(prevMeta.id)}
                  aria-label="Önceki dosya"
                  className="grid h-8 w-8 place-items-center rounded-md text-[#0A1A2B] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={!nextMeta}
                  onClick={() => nextMeta && onSelectSample(nextMeta.id)}
                  aria-label="Sıradaki dosya"
                  className="grid h-8 w-8 place-items-center rounded-md text-[#0A1A2B] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 5-Second Executive Summary Strip (Risk / Found / Action) */}
          <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6ECF1] bg-[#F8FAFC] border-b border-[#E6ECF1] px-5 sm:px-8 py-4 gap-4 md:gap-0 text-[0.86rem]">
            <div className="md:pr-6">
              <dt className="text-[0.74rem] font-semibold text-[#B43422] mb-1">
                Risk / Sorun
              </dt>
              <dd className="text-[#3C5064] leading-snug">{activeMeta.summary.problem}</dd>
            </div>
            <div className="pt-3 md:pt-0 md:px-6">
              <dt className="text-[0.74rem] font-semibold text-[#0A1A2B] mb-1">
                Sistemin yakaladığı
              </dt>
              <dd className="text-[#3C5064] leading-snug">{activeMeta.summary.found}</dd>
            </div>
            <div className="pt-3 md:pt-0 md:pl-6">
              <dt className="text-[0.74rem] font-semibold text-[#0A7368] mb-1">
                Sonraki adım
              </dt>
              <dd className="font-medium text-[#0A1A2B] leading-snug">
                {activeMeta.summary.action}
              </dd>
            </div>
          </dl>

          {/* Active Sample Document Body */}
          <div className="p-5 sm:p-8 lg:p-10 bg-[#EFF3F7]/70">{renderSampleBody()}</div>

          {/* Bottom Typographic Stage Navigation */}
          <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-5 bg-white border-t border-[#E6ECF1]">
            {prevMeta ? (
              <button
                type="button"
                onClick={() => onSelectSample(prevMeta.id)}
                className="group inline-flex items-center gap-3 text-left transition-colors cursor-pointer min-w-0"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0A1A2B] transition-colors group-hover:bg-[#0A1A2B] group-hover:text-white">
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
                <span className="min-w-0">
                  <small className="block text-[0.73rem] text-[#5A6F82] tabular-nums">
                    Önceki dosya · {prevMeta.num}
                  </small>
                  <span className="block font-display text-[0.92rem] font-bold text-[#0A1A2B] group-hover:text-[#0A7368] truncate">
                    {prevMeta.title}
                  </span>
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextMeta && (
              <button
                type="button"
                onClick={() => onSelectSample(nextMeta.id)}
                className="group ml-auto inline-flex items-center gap-3 text-right transition-colors cursor-pointer min-w-0"
              >
                <span className="min-w-0">
                  <small className="block text-[0.73rem] text-[#5A6F82] tabular-nums">
                    Sıradaki dosya · {nextMeta.num}
                  </small>
                  <span className="block font-display text-[0.92rem] font-bold text-[#0A1A2B] group-hover:text-[#0A7368] truncate">
                    {nextMeta.title}
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0A1A2B] text-white transition-colors group-hover:bg-[#0A7368]">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Decision Banner */}
        <div className="mt-12 rounded-xl border border-[#DCE4EB] bg-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h3 className="font-display text-[1.45rem] sm:text-[1.75rem] font-bold text-[#0A1A2B]">
              Hangisi önce işinize yarar?
            </h3>
            <p className="mt-2 text-[0.975rem] text-[#455A6E]">
              Geçmiş satışlarınız varsa oradan başlayabiliriz. Yeni bir pazara girmek istiyorsanız
              ürününüzü ve hedef ülkenizi konuşalım.
            </p>
          </div>
          <div className="lg:col-span-5 grid gap-2.5">
            <button
              type="button"
              onClick={() => onChoosePath('yeni')}
              className="flex min-h-[50px] w-full items-center justify-between gap-4 rounded-md bg-[#0A7368] px-5 py-3 text-[0.95rem] font-semibold text-white hover:bg-[#085A51] transition-colors cursor-pointer"
            >
              <span>Yeni müşteri arıyorum</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => onChoosePath('mevcut')}
              className="flex min-h-[50px] w-full items-center justify-between gap-4 rounded-md border border-[#0A1A2B] bg-white px-5 py-3 text-[0.95rem] font-semibold text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white transition-colors cursor-pointer"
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
