import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
} from 'lucide-react';
import {
  CULTURE_COUNTRIES,
  FOLLOW_UP_TASKS,
  FRENCH_BUYERS,
  MULTILINGUAL_LETTERS,
  STAGE_ORDER,
  WORK_ITEMS,
} from '../data/exportaData';

interface WorkbenchSectionProps {
  activeWorkId: string;
  onSelectWork: (id: string) => void;
  onOpenSample: (sampleId: string) => void;
  onRequestSimilar: (processLabel: string) => void;
}

export default function WorkbenchSection({
  activeWorkId,
  onSelectWork,
  onOpenSample,
  onRequestSimilar,
}: WorkbenchSectionProps) {
  // Interactive mini-demo states
  const [buyerFilter, setBuyerFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'X'>('ALL');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('t1');
  const [langCode, setLangCode] = useState<'fr' | 'en' | 'de' | 'es'>('fr');
  const [draftMode, setDraftMode] = useState<'safe' | 'held'>('safe');
  const [approved, setApproved] = useState(false);
  const [loadedQty, setLoadedQty] = useState(412);
  const [docMode, setDocMode] = useState<'std' | 'lc'>('std');
  const [countryIdx, setCountryIdx] = useState(0);

  const activeIdx = Math.max(
    0,
    WORK_ITEMS.findIndex((item) => item.id === activeWorkId)
  );
  const activeItem = WORK_ITEMS[activeIdx];
  const prevItem = activeIdx > 0 ? WORK_ITEMS[activeIdx - 1] : null;
  const nextItem = activeIdx < WORK_ITEMS.length - 1 ? WORK_ITEMS[activeIdx + 1] : null;

  const selectedLang =
    MULTILINGUAL_LETTERS.langs.find((l) => l.code === langCode) ||
    MULTILINGUAL_LETTERS.langs[0];

  const isWideDemo = activeItem.id === 'mesaj';
  const qtyMismatch = loadedQty !== 412;

  const filteredBuyers =
    buyerFilter === 'ALL'
      ? FRENCH_BUYERS.slice(0, 5)
      : FRENCH_BUYERS.filter((b) => b.grade === buyerFilter);

  const renderDemo = (id: string) => {
    switch (id) {
      case 'alici':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Fransa · Aday eleme önizlemesi
              </b>
              <span className="text-[0.78rem] text-[#5A6F82]">Temsili örnek</span>
            </div>

            <div className="px-5 pt-3.5 pb-2">
              <div
                className="inline-flex flex-wrap rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5"
                role="group"
                aria-label="Aday sınıf filtresi"
              >
                {[
                  { k: 'ALL' as const, label: 'Tümü' },
                  { k: 'A' as const, label: 'A · Öncelikli' },
                  { k: 'B' as const, label: 'B · Eksik' },
                  { k: 'C' as const, label: 'C · Beklet' },
                  { k: 'X' as const, label: 'Elenen' },
                ].map((opt) => (
                  <button
                    key={opt.k}
                    type="button"
                    aria-pressed={buyerFilter === opt.k}
                    onClick={() => setBuyerFilter(opt.k)}
                    className={`px-2.5 py-1 text-[0.78rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                      buyerFilter === opt.k
                        ? 'bg-[#0A1A2B] text-white'
                        : 'text-[#3C5064] hover:text-[#0A1A2B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <ul className="divide-y divide-[#E4EBF0] text-[0.86rem]">
              {filteredBuyers.map((b) => (
                <li
                  key={b.id}
                  className={`flex items-start justify-between gap-3 px-5 py-3 ${
                    b.grade === 'X' ? 'bg-[#FDF5F3]' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <b className="block font-semibold text-[#0A1A2B] leading-snug">{b.label}</b>
                    <span className="block text-[0.8rem] text-[#5A6F82] mt-0.5 leading-snug">
                      {b.summary}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[0.76rem] font-bold shrink-0 px-2 py-0.5 rounded ${
                      b.grade === 'A'
                        ? 'bg-[#D2EBDC] text-[#0D4A2D]'
                        : b.grade === 'B'
                          ? 'bg-[#FEF1C4] text-[#6B4C00]'
                          : b.grade === 'C'
                            ? 'bg-[#E8EDF2] text-[#3C5064]'
                            : 'bg-[#FBEAE6] text-[#B43422]'
                    }`}
                  >
                    {b.grade === 'X' ? 'Elendi' : b.grade}
                  </span>
                </li>
              ))}
            </ul>
            <p className="px-5 py-2.5 text-[0.78rem] text-[#5A6F82] bg-[#F8FAFC] border-t border-[#E7ECF1]">
              Rakipler, mevcut bayi müşterileri ve kapanmış firmalar mesaj atılmadan ayrılır.
            </p>
          </div>
        );

      case 'mesaj':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4">
              <div
                className="inline-flex flex-wrap rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5"
                role="group"
                aria-label="Örnek mesaj dilleri"
              >
                {MULTILINGUAL_LETTERS.langs.map((l) => {
                  const isOn = l.code === langCode;
                  return (
                    <button
                      key={l.code}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => setLangCode(l.code as 'fr' | 'en' | 'de' | 'es')}
                      className={`px-3 py-1.5 text-[0.82rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                        isOn
                          ? 'bg-[#0A1A2B] text-white shadow-xs'
                          : 'text-[#3C5064] hover:text-[#0A1A2B]'
                      }`}
                    >
                      {l.name}
                    </button>
                  );
                })}
              </div>
              <p className="text-[0.82rem] text-[#5A6F82]">
                Kime: <b className="text-[#0A1A2B]">Lyon · Kapı Distribütörü</b>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 px-5 pt-3">
              <div
                className="inline-flex rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5"
                role="group"
                aria-label="Taslak"
              >
                <button
                  type="button"
                  aria-pressed={draftMode === 'safe'}
                  onClick={() => setDraftMode('safe')}
                  className={`px-3 py-1.5 text-[0.82rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                    draftMode === 'safe'
                      ? 'bg-[#0A7368] text-white'
                      : 'text-[#3C5064] hover:text-[#0A1A2B]'
                  }`}
                >
                  Onaya hazır taslak
                </button>
                <button
                  type="button"
                  aria-pressed={draftMode === 'held'}
                  onClick={() => {
                    setDraftMode('held');
                    setApproved(false);
                  }}
                  className={`px-3 py-1.5 text-[0.82rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                    draftMode === 'held'
                      ? 'bg-[#B43422] text-white'
                      : 'text-[#3C5064] hover:text-[#0A1A2B]'
                  }`}
                >
                  Durdurulan taslak
                </button>
              </div>
            </div>

            {draftMode === 'held' && (
              <div className="mx-5 mt-4 flex items-start gap-2.5 rounded-lg border border-[#B43422]/40 bg-[#FDF2F0] px-4 py-3 text-[0.86rem] text-[#8A2416]">
                <AlertCircle className="h-4 w-4 mt-[2px] shrink-0 text-[#B43422]" />
                <span>
                  <b>Yangına dayanıklı seri:</b> Belge kontrolü bekleniyor, bu serinin tanıtımı
                  durduruldu.
                </span>
              </div>
            )}

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 px-5 pt-5 pb-14">
              <div lang={selectedLang.code}>
                <h5 className="font-display text-[0.95rem] font-bold text-[#0A1A2B] mb-2">
                  {selectedLang.subject}
                </h5>
                <p className="whitespace-pre-line text-[0.9rem] leading-[1.6] text-[#1D3247]">
                  {draftMode === 'safe' ? selectedLang.safe : selectedLang.held}
                </p>
              </div>
              <div className="md:pl-6 md:border-l md:border-[#DCE4EB]">
                <h5 className="font-display text-[0.95rem] font-bold text-[#4B5E70] mb-2">
                  Türkçe karşılığı
                </h5>
                <p className="whitespace-pre-line text-[0.9rem] leading-[1.6] text-[#4B5E70]">
                  {draftMode === 'safe'
                    ? MULTILINGUAL_LETTERS.tr.safe
                    : MULTILINGUAL_LETTERS.tr.held}
                </p>
              </div>

              {(draftMode === 'held' || approved) && (
                <div
                  key={draftMode === 'held' ? 'held' : 'ok'}
                  className={`stamp-pop pointer-events-none absolute right-5 bottom-4 rounded border-2 px-3 py-1 font-display text-[0.95rem] font-bold uppercase tracking-wider bg-white/90 ${
                    draftMode === 'held'
                      ? 'border-[#B43422] text-[#B43422]'
                      : 'border-[#0A7368] text-[#0A7368]'
                  }`}
                >
                  {draftMode === 'held' ? 'Durduruldu' : 'Onaylandı'}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE4EB] bg-[#F4F7F9] px-5 py-3">
              <span className="text-[0.86rem] font-semibold text-[#0A1A2B]">
                {draftMode === 'held'
                  ? 'Belge tamamlanmadan onaylanamaz'
                  : approved
                    ? 'Onaylandı, gönderime hazır'
                    : 'Onayınızı bekliyor'}
              </span>
              <button
                type="button"
                disabled={draftMode === 'held'}
                onClick={() => setApproved((v) => !v)}
                className={`inline-flex min-h-[38px] items-center justify-center rounded-md px-4 py-1.5 text-[0.85rem] font-semibold transition-colors whitespace-nowrap ${
                  draftMode === 'held'
                    ? 'bg-[#DCE4EB] text-[#647788] cursor-not-allowed'
                    : approved
                      ? 'border border-[#0A1A2B] bg-white text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white cursor-pointer'
                      : 'bg-[#0A7368] text-white hover:bg-[#085A51] cursor-pointer'
                }`}
              >
                {approved ? 'Onayı geri al' : 'Onayla'}
              </button>
            </div>
            <p className="px-5 py-2.5 text-[0.78rem] text-[#5A6F82] bg-white border-t border-[#E7ECF1]">
              Temsili örnektir, bu sayfadan mesaj gönderilmez. Burada dört dil gösteriliyor.
            </p>
          </div>
        );

      case 'takip':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Bugünün takip ajandası
              </b>
              <span className="text-[0.78rem] text-[#5A6F82]">Detay için tıklayın</span>
            </div>
            <ul className="divide-y divide-[#E4EBF0] text-[0.9rem]">
              {FOLLOW_UP_TASKS.map((item) => {
                const isOpen = selectedTaskId === item.id;
                return (
                  <li key={item.id} className={item.late ? 'bg-[#FDF5F3]/70' : 'bg-white'}>
                    <button
                      type="button"
                      onClick={() => setSelectedTaskId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-[#F4F7F9]/80 transition-colors cursor-pointer"
                    >
                      <div>
                        <b className="block text-[#0A1A2B]">{item.buyer}</b>
                        <span className="text-[#4B5E70] text-[0.84rem]">{item.task}</span>
                      </div>
                      <span
                        className={`text-[0.8rem] font-semibold whitespace-nowrap shrink-0 ${
                          item.late ? 'text-[#B43422]' : 'text-[#0A7368]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-[0.82rem] space-y-1.5 border-t border-[#E7ECF1] bg-white/80">
                        <p className="text-[#455A6E]">
                          <b className="text-[#0A1A2B]">Son durum:</b> {item.lastNote}
                        </p>
                        <p className="text-[#0A5A51]">
                          <b>Hazır öneri:</b> {item.suggested}
                        </p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        );

      case 'siparis':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Sipariş: 412 kapı
              </b>
              <span className="text-[0.8rem] text-[#5A6F82]">Temsili örnek</span>
            </div>
            <dl className="divide-y divide-[#E4EBF0] text-[0.92rem]">
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Sipariş tutarı</dt>
                <dd className="font-mono font-semibold text-[#0A1A2B]">47.176,00 USD</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Gelen avans</dt>
                <dd className="font-mono font-semibold text-[#0A7368]">14.152,80 USD</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Kalan bakiye</dt>
                <dd className="font-mono font-semibold text-[#0A1A2B]">33.023,20 USD</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Yükleme</dt>
                <dd className="font-semibold text-[#0A1A2B]">29 Ocak</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3 bg-[#FDF5F3]">
                <dt className="text-[#5A6F82]">Sıradaki iş</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-[#B43422]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Bakiye hatırlatılacak</span>
                </dd>
              </div>
            </dl>
          </div>
        );

      case 'belgeler':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 border-b border-[#0A1A2B]">
              <div
                className="inline-flex rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5"
                role="group"
                aria-label="Belge işlem türü"
              >
                <button
                  type="button"
                  aria-pressed={docMode === 'std'}
                  onClick={() => setDocMode('std')}
                  className={`px-3 py-1 text-[0.78rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                    docMode === 'std'
                      ? 'bg-[#0A1A2B] text-white'
                      : 'text-[#3C5064] hover:text-[#0A1A2B]'
                  }`}
                >
                  Standart set
                </button>
                <button
                  type="button"
                  aria-pressed={docMode === 'lc'}
                  onClick={() => setDocMode('lc')}
                  className={`px-3 py-1 text-[0.78rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                    docMode === 'lc'
                      ? 'bg-[#0A7368] text-white'
                      : 'text-[#3C5064] hover:text-[#0A1A2B]'
                  }`}
                >
                  Akreditifli (L/C)
                </button>
              </div>
              <span className="text-[0.78rem] text-[#5A6F82]">Temsili örnek</span>
            </div>

            {docMode === 'std' ? (
              <>
                <div className="flex items-center justify-between gap-4 px-5 py-4 bg-[#F4F7F9] border-b border-[#DCE4EB]">
                  <div>
                    <span className="block font-semibold text-[#0A1A2B] text-[0.92rem]">
                      Yüklenen koli
                    </span>
                    <span className="text-[0.78rem] text-[#5A6F82]">
                      Farkı görmek için adedi değiştirin
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setLoadedQty((q) => Math.max(400, q - 1))}
                      aria-label="Bir koli azalt"
                      className="grid h-10 w-10 place-items-center rounded-md border border-[#8FA3B5] bg-white text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white transition-colors cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <output className="min-w-[3.2ch] text-center font-mono text-[1.45rem] font-bold text-[#0A1A2B]">
                      {loadedQty}
                    </output>
                    <button
                      type="button"
                      onClick={() => setLoadedQty((q) => Math.min(415, q + 1))}
                      aria-label="Bir koli artır"
                      className="grid h-10 w-10 place-items-center rounded-md border border-[#8FA3B5] bg-white text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE4EB] text-[0.86rem]">
                  <div className="px-5 py-3.5">
                    <p className="text-[0.78rem] font-semibold text-[#5A6F82] mb-2">
                      Sipariş miktarı
                    </p>
                    <dl className="divide-y divide-[#EDF2F6]">
                      {['Teklif', 'Proforma', 'Satış emri'].map((label) => (
                        <div key={label} className="flex justify-between py-2">
                          <dt className="text-[#455A6E]">{label}</dt>
                          <dd className="font-mono font-semibold text-[#0A1A2B]">412 koli</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="px-5 py-3.5">
                    <p className="text-[0.78rem] font-semibold text-[#5A6F82] mb-2">
                      Belge seti
                    </p>
                    <dl className="divide-y divide-[#EDF2F6]">
                      {[
                        'Yükleme listesi',
                        'Ticari fatura',
                        'Çeki listesi',
                        'Konşimento talimatı',
                      ].map((label) => (
                        <div key={label} className="flex justify-between py-2">
                          <dt className="text-[#455A6E]">{label}</dt>
                          <dd
                            className={`font-mono font-semibold ${
                              qtyMismatch
                                ? 'text-[#0A7368] underline underline-offset-2'
                                : 'text-[#0A1A2B]'
                            }`}
                          >
                            {loadedQty} koli
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div
                  className={`border-t px-5 py-2.5 text-[0.82rem] font-medium ${
                    qtyMismatch
                      ? 'border-[#0A7368]/25 bg-[#EAF4F2] text-[#0A5A51]'
                      : 'border-[#E7ECF1] bg-white text-[#5A6F82]'
                  }`}
                >
                  {qtyMismatch
                    ? `Dört yükleme evrakı otomatik olarak ${loadedQty} koliyle güncellendi. Siparişle fark: ${Math.abs(412 - loadedQty)} koli.`
                    : 'Sipariş ve yükleme belgeleri birbiriyle tutarlı (412 koli).'}
                </div>
              </>
            ) : (
              <>
                <div className="px-5 py-3.5 bg-[#F4F7F9] border-b border-[#DCE4EB]">
                  <p className="font-semibold text-[#0A1A2B] text-[0.9rem]">
                    L/C metninden çıkarılan kontrol listesi
                  </p>
                  <p className="text-[0.78rem] text-[#5A6F82] mt-0.5">
                    Belge setleri doğrudan aşağıdaki akreditif şartlarına göre hazırlanır.
                  </p>
                </div>
                <ul className="divide-y divide-[#E4EBF0] text-[0.86rem]">
                  {[
                    {
                      k: 'Mal tanımı ve GTİP (Alan 45A)',
                      note: 'Fatura metni L/C ifadesiyle birebir aynı olmalı.',
                      ok: true,
                    },
                    {
                      k: 'Son yükleme tarihi (Alan 44C)',
                      note: 'Konşimento tarihi sınırı aşamaz; gemi takvimi uyarıldı.',
                      ok: true,
                    },
                    {
                      k: 'İbraz süresi ve ciro ifadesi (Alan 48)',
                      note: 'Menşe şahadetnamesinde eksik L/C numarası tespit edildi.',
                      ok: false,
                    },
                    {
                      k: 'Kısmi yükleme / aktarma (Alan 43P/T)',
                      note: 'Yasak; tek konşimento ve tek sevkiyat olarak planlandı.',
                      ok: true,
                    },
                  ].map((row) => (
                    <li
                      key={row.k}
                      className={`flex items-start justify-between gap-3 px-5 py-3 ${
                        row.ok ? 'bg-white' : 'bg-[#FDF5F3]'
                      }`}
                    >
                      <div className="min-w-0">
                        <b className="block font-semibold text-[#0A1A2B] leading-snug">{row.k}</b>
                        <span className="block text-[0.8rem] text-[#5A6F82] mt-0.5 leading-snug">
                          {row.note}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 shrink-0 text-[0.78rem] font-semibold whitespace-nowrap ${
                          row.ok ? 'text-[#0A7368]' : 'text-[#B43422]'
                        }`}
                      >
                        {row.ok ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        ) : (
                          <AlertCircle className="h-3.5 w-3.5" />
                        )}
                        <span>{row.ok ? 'Uygun' : 'Düzeltilecek'}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#B43422]/25 bg-[#FDF5F3] px-5 py-2.5 text-[0.8rem] font-medium text-[#8A2416]">
                  Banka rezerv masrafı, ödeme gecikmesi ve ardiye riski sevkiyat öncesi önlenir.
                </div>
              </>
            )}
          </div>
        );

      case 'sartlar':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Fransa · ithalat şartları
              </b>
              <span className="text-[0.8rem] text-[#5A6F82]">Temsili örnek</span>
            </div>
            <dl className="divide-y divide-[#E4EBF0] text-[0.92rem]">
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Zorunlu ürün belgesi</dt>
                <dd className="font-semibold text-[#0A1A2B]">Var</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3 bg-[#FDF5F3]">
                <dt className="text-[#5A6F82]">Belgenin kapsadığı model</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-[#B43422]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>12 modelin 9’u</span>
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Yerel dilde etiket ve kılavuz</dt>
                <dd className="font-semibold text-[#0A1A2B]">Hazırlanacak</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Karar</dt>
                <dd className="font-semibold text-[#0A7368]">9 modelle başlanır</dd>
              </div>
            </dl>
          </div>
        );

      case 'teklif':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Temsili maliyet karşılaştırması
              </b>
              <span className="text-[0.8rem] text-[#5A6F82]">Adet başına, USD</span>
            </div>

            <div className="px-5 pt-5 space-y-2.5">
              <div className="grid grid-cols-[54px_1fr_auto] items-center gap-3 text-[0.84rem]">
                <span className="font-semibold text-[#455A6E]">Rakip</span>
                <div className="flex h-6 gap-0.5 rounded overflow-hidden bg-[#F1F5F9]">
                  <i className="bg-[#0A1A2B]" style={{ width: '80%' }} />
                  <i className="bg-[#0A8F82]" style={{ width: '16%' }} />
                  <i className="bg-[#93A6B2]" style={{ width: '4%' }} />
                </div>
                <span className="font-mono font-bold text-[#0A1A2B]">125 USD</span>
              </div>
              <div className="grid grid-cols-[54px_1fr_auto] items-center gap-3 text-[0.84rem]">
                <span className="font-semibold text-[#0A7368]">Siz</span>
                <div className="flex h-6 gap-0.5 rounded overflow-hidden bg-[#F1F5F9]">
                  <i className="bg-[#0A1A2B]" style={{ width: '89.6%' }} />
                  <i className="bg-[#0A8F82]" style={{ width: '4.8%' }} />
                </div>
                <span className="font-mono font-bold text-[#0A7368]">118 USD</span>
              </div>
            </div>

            <table className="w-full mt-5 text-[0.9rem] border-collapse">
              <thead className="text-[#5A6F82] text-[0.8rem]">
                <tr>
                  <th className="text-left font-medium px-5 py-2">Kalem</th>
                  <th className="text-right font-medium px-4 py-2">Rakip</th>
                  <th className="text-right font-medium px-5 py-2">Siz</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7ECF1]">
                <tr>
                  <th className="text-left font-normal px-5 py-2.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#0A1A2B] mr-2.5" />
                    FOB fiyatı
                  </th>
                  <td className="text-right font-mono px-4 py-2.5">100</td>
                  <td className="text-right font-mono px-5 py-2.5">112</td>
                </tr>
                <tr>
                  <th className="text-left font-normal px-5 py-2.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#0A8F82] mr-2.5" />
                    Navlun
                  </th>
                  <td className="text-right font-mono px-4 py-2.5">20</td>
                  <td className="text-right font-mono px-5 py-2.5">6</td>
                </tr>
                <tr>
                  <th className="text-left font-normal px-5 py-2.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-[2px] bg-[#93A6B2] mr-2.5" />
                    Gümrük vergisi
                  </th>
                  <td className="text-right font-mono px-4 py-2.5">5</td>
                  <td className="text-right font-mono px-5 py-2.5">0</td>
                </tr>
              </tbody>
              <tfoot className="border-t border-[#0A1A2B] bg-[#F4F7F9]">
                <tr>
                  <th className="text-left font-semibold px-5 py-3">Üç kalemin toplamı</th>
                  <td className="text-right font-mono font-bold px-4 py-3">125 USD</td>
                  <td className="text-right font-mono font-bold text-[#0A7368] px-5 py-3">
                    118 USD
                  </td>
                </tr>
              </tfoot>
            </table>
            <p className="px-5 py-3 text-[0.84rem] font-semibold text-[#0A1A2B]">
              FOB’da 12 USD pahalı görünürken, navlun ve gümrük avantajıyla alıcıya 7 USD daha
              uygun ulaşabilirsiniz.
            </p>
          </div>
        );

      case 'firma':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Firma dosyası · Tek kaynak
              </b>
              <span className="text-[0.8rem] text-[#5A6F82]">Temsili örnek</span>
            </div>
            <dl className="divide-y divide-[#E4EBF0] text-[0.92rem]">
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Ürün</dt>
                <dd className="font-semibold text-[#0A1A2B]">Çelik kapı, 12 model</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Kapasite</dt>
                <dd className="font-semibold text-[#0A1A2B]">Ayda 900 adet</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Teslim</dt>
                <dd className="font-semibold text-[#0A1A2B]">FOB Mersin</dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3">
                <dt className="text-[#5A6F82]">Test raporu</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-[#0A7368]">
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} />
                  <span>Doğrulandı</span>
                </dd>
              </div>
              <div className="flex justify-between gap-4 px-5 py-3 bg-[#FDF5F3]">
                <dt className="text-[#5A6F82]">Yangın dayanım belgesi</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-[#B43422]">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Eksik, size soruldu</span>
                </dd>
              </div>
            </dl>
          </div>
        );

      case 'kultur': {
        const c = CULTURE_COUNTRIES[countryIdx] || CULTURE_COUNTRIES[0];
        return (
          <div>
            <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
              <div className="flex items-baseline justify-between px-5 py-3.5 border-b border-[#0A1A2B]">
                <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">Ülke notu</b>
                <span className="text-[0.8rem] text-[#5A6F82]">Temsili örnek</span>
              </div>

              <div className="px-5 pt-4">
                <div
                  className="inline-flex flex-wrap rounded-md border border-[#CBD5DF] bg-[#F4F7F9] p-0.5"
                  role="group"
                  aria-label="Ülke"
                >
                  {CULTURE_COUNTRIES.map((country, idx) => (
                    <button
                      key={country.name}
                      type="button"
                      aria-pressed={idx === countryIdx}
                      onClick={() => setCountryIdx(idx)}
                      className={`px-3.5 py-1.5 text-[0.84rem] font-semibold rounded-[5px] whitespace-nowrap transition-colors cursor-pointer ${
                        idx === countryIdx
                          ? 'bg-[#0A1A2B] text-white'
                          : 'text-[#3C5064] hover:text-[#0A1A2B]'
                      }`}
                    >
                      {country.name}
                    </button>
                  ))}
                </div>
              </div>

              <dl className="divide-y divide-[#E7ECF1] px-5 py-3 mt-2 text-[0.92rem]">
                {['Nasıl hitap edilir', 'Nasıl başlanır', 'Neye dikkat edilir'].map(
                  (label, i) => (
                    <div key={label} className="py-3">
                      <dt className="text-[0.8rem] font-medium text-[#5A6F82] mb-1">{label}</dt>
                      <dd className="font-semibold text-[#0A1A2B] leading-snug">{c.notes[i]}</dd>
                    </div>
                  )
                )}
              </dl>
            </div>
            <p className="mt-3 text-[0.8rem] text-[#5A6F82]">
              Örnek nottur. Sizin hedef ülkenizin notu, kurulumda güncel kaynaklara bakılarak
              hazırlanır.
            </p>
          </div>
        );
      }

      case 'rapor':
        return (
          <div className="rounded-xl border border-[#DCE4EB] bg-white overflow-hidden shadow-[0_8px_28px_-18px_rgba(10,26,43,0.18)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-3.5 border-b border-[#0A1A2B]">
              <b className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                Temsili aylık rapor
              </b>
              <span className="text-[0.8rem] text-[#5A6F82]">Örnek firma · Fransa · ilk ay</span>
            </div>

            <dl className="grid grid-cols-3 gap-4 px-5 py-5 border-b border-[#E7ECF1]">
              {[
                { n: '80', l: 'doğrulanan alıcı' },
                { n: '76', l: 'mesaj ulaşan alıcı' },
                { n: '3', l: 'ilgilenen alıcı' },
              ].map((stat) => (
                <div key={stat.l} className="flex flex-col-reverse">
                  <dt className="text-[0.78rem] text-[#5A6F82] leading-tight mt-1">{stat.l}</dt>
                  <dd className="font-display text-[2rem] sm:text-[2.35rem] font-bold leading-none text-[#0A1A2B] tabular-nums">
                    {stat.n}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="overflow-x-auto">
              <table className="w-full text-[0.88rem] border-collapse">
                <thead className="bg-[#F4F7F9] text-[#5A6F82] text-[0.78rem]">
                  <tr>
                    <th className="text-left font-medium px-5 py-2.5">Alıcı</th>
                    <th className="text-left font-medium px-3 py-2.5">Ne istedi</th>
                    <th className="text-left font-medium px-5 py-2.5">Sizin sıradaki adımınız</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7ECF1]">
                  <tr>
                    <th className="text-left font-semibold px-5 py-3 text-[#0A1A2B]">
                      Lyon · Distribütör
                      <small className="block font-normal text-[#5A6F82]">Aday A</small>
                    </th>
                    <td className="px-3 py-3 text-[#3C5064]">Katalog ve test raporu</td>
                    <td className="px-5 py-3 font-semibold text-[#0A7368]">
                      Raporu bugün gönderin
                    </td>
                  </tr>
                  <tr>
                    <th className="text-left font-semibold px-5 py-3 text-[#0A1A2B]">
                      Lille · Yapı market
                      <small className="block font-normal text-[#5A6F82]">Aday A</small>
                    </th>
                    <td className="px-3 py-3 text-[#3C5064]">40 adet için fiyat</td>
                    <td className="px-5 py-3 font-semibold text-[#0A7368]">Fiyatı onaylayın</td>
                  </tr>
                  <tr>
                    <th className="text-left font-semibold px-5 py-3 text-[#0A1A2B]">
                      Nantes · Toptancı
                      <small className="block font-normal text-[#5A6F82]">Aday B</small>
                    </th>
                    <td className="px-3 py-3 text-[#3C5064]">Teslim süresi</td>
                    <td className="px-5 py-3 font-semibold text-[#0A7368]">
                      Üretimden tarih alın
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="px-5 py-2.5 text-[0.78rem] text-[#5A6F82] bg-[#F8FAFC] border-t border-[#E7ECF1]">
              Rakamlar örnektir, sonuç taahhüdü değildir.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="neler"
      className="bg-[#0A1A2B] text-white py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="neler-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7">
            <p className="text-[0.95rem] font-semibold text-[#7FE8D8] mb-2">
              Neler yapar? · 4 aşamada gerçek ihracat sırası
            </p>
            <h2
              id="neler-h"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white"
            >
              10 temel işlev
            </h2>
          </div>
          <p className="lg:col-span-5 text-[0.98rem] leading-[1.6] text-[#C6D5E3] max-w-[50ch]">
            Bir işlev seçin; çözdüğü sorunu, ürettiği dosyayı ve kontrol noktasını görün. Onay
            ve son karar her adımda sizde kalır.
          </p>
        </div>

        {/* Desktop Workbench: 4-Stage Grouped Rail + Inspector Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-12 rounded-2xl overflow-hidden border border-white/12 bg-[#0B1C2D] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.6)]">
          {/* Left Tab Rail Grouped by Stage */}
          <div
            className="xl:col-span-4 p-3.5 sm:p-4 space-y-5 bg-[#0B1C2D]"
            role="tablist"
            aria-label="10 temel işlev"
          >
            {STAGE_ORDER.map((stageName, sIdx) => {
              const stageItems = WORK_ITEMS.filter((w) => w.stage === stageName);
              return (
                <div key={stageName}>
                  <p className="px-3 mb-2 text-[0.75rem] font-semibold tracking-wide text-[#7FE8D8]/85 flex items-center gap-2">
                    <span className="font-mono tabular-nums text-[#7FE8D8]">0{sIdx + 1}</span>
                    <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                    <span>{stageName}</span>
                  </p>
                  <div className="space-y-1">
                    {stageItems.map((item) => {
                      const isSelected = item.id === activeItem.id;
                      return (
                        <button
                          key={item.id}
                          id={`work-tab-${item.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => onSelectWork(item.id)}
                          className={`group relative w-full text-left rounded-xl px-3.5 py-2.5 transition-all duration-150 cursor-pointer flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] ${
                            isSelected
                              ? 'bg-white text-[#0A1A2B] shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)]'
                              : 'text-white/95 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[0.74rem] font-bold tabular-nums transition-colors ${
                              isSelected
                                ? 'bg-[#0A7368] text-white'
                                : 'bg-white/[0.07] text-[#7FE8D8] group-hover:bg-white/[0.12]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="min-w-0 flex-1">
                            <b
                              className={`block font-display text-[0.94rem] font-bold leading-snug ${
                                isSelected ? 'text-[#0A1A2B]' : 'text-white'
                              }`}
                            >
                              {item.nav}
                            </b>
                            <span
                              className={`block text-[0.79rem] leading-snug mt-0.5 ${
                                isSelected ? 'text-[#4B5E70]' : 'text-[#9BB1C4]'
                              }`}
                            >
                              {item.pain}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className={`mt-1.5 h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                              isSelected
                                ? 'text-[#0A7368] translate-x-0.5'
                                : 'text-white/25 group-hover:text-white/60 group-hover:translate-x-0.5'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Inspector Pane */}
          <div
            role="tabpanel"
            aria-labelledby={`work-tab-${activeItem.id}`}
            className="xl:col-span-8 bg-white text-[#0A1A2B] p-6 sm:p-9 lg:p-11 flex flex-col justify-between"
          >
            <div>
              <div
                className={`grid gap-8 ${
                  isWideDemo ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12 items-start'
                }`}
              >
                {/* Description Column */}
                <div
                  className={
                    isWideDemo
                      ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
                      : 'lg:col-span-5'
                  }
                >
                  <div className={isWideDemo ? 'lg:col-span-6' : ''}>
                    <p className="text-[0.8rem] font-semibold text-[#5A6F82] mb-2 tabular-nums">
                      <span className="font-mono text-[#0A7368]">{activeItem.num} / 10</span>
                      <span className="mx-2 text-[#B8C6D3]" aria-hidden="true">
                        ·
                      </span>
                      <span>{activeItem.stage}</span>
                    </p>
                    <h3 className="font-display text-[1.65rem] sm:text-[1.9rem] font-bold leading-[1.16] tracking-[-0.02em] text-[#0A1A2B]">
                      {activeItem.nav}
                    </h3>
                    <p className="mt-3 text-[0.97rem] leading-[1.62] text-[#3C5064]">
                      {activeItem.lead}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenSample(activeItem.sampleId)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0A1A2B] px-4 py-2 text-[0.86rem] font-semibold text-white transition-colors hover:bg-[#0A7368] cursor-pointer whitespace-nowrap"
                      >
                        <span>Örnek dosyayı açın</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestSimilar(activeItem.nav)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 px-1.5 py-2 text-[0.86rem] font-semibold text-[#0A7368] underline decoration-[#0A7368]/40 underline-offset-4 hover:decoration-[#0A7368] cursor-pointer whitespace-nowrap"
                      >
                        <span>Kendi ürünüm için konuşalım</span>
                      </button>
                    </div>
                  </div>

                  <ul
                    className={`space-y-2.5 text-[0.92rem] text-[#1D3247] ${
                      isWideDemo ? 'lg:col-span-6 lg:pt-7' : 'mt-6 pt-5 border-t border-[#E6ECF1]'
                    }`}
                  >
                    {activeItem.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 leading-snug">
                        <Check
                          aria-hidden="true"
                          className="mt-[3px] h-4 w-4 shrink-0 text-[#0A7368]"
                          strokeWidth={2.25}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Interactive Demo Card */}
                <div className={isWideDemo ? 'w-full' : 'lg:col-span-7'}>
                  {renderDemo(activeItem.id)}
                </div>
              </div>

              {/* Clean Output / Human Control Strip (unboxed metadata) */}
              <div className="mt-8 pt-4 border-t border-[#E6ECF1] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.85rem]">
                <p className="text-[#455A6E]">
                  <b className="font-semibold text-[#0A1A2B]">Çıktı:</b> {activeItem.output}
                </p>
                <p className="text-[#0A5A51]">
                  <b className="font-semibold text-[#0A7368]">Kontrol:</b> {activeItem.control}
                </p>
              </div>
            </div>

            {/* Bottom Typographic Prev / Next Navigation */}
            <div className="mt-6 pt-5 border-t border-[#E6ECF1] flex items-center justify-between gap-4">
              {prevItem ? (
                <button
                  type="button"
                  onClick={() => onSelectWork(prevItem.id)}
                  className="group inline-flex items-center gap-3 text-left transition-colors cursor-pointer min-w-0"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F1F5F9] text-[#0A1A2B] transition-colors group-hover:bg-[#0A1A2B] group-hover:text-white">
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                  </span>
                  <span className="min-w-0">
                    <small className="block text-[0.74rem] text-[#5A6F82] tabular-nums">
                      Önceki · {prevItem.num}
                    </small>
                    <span className="block font-display text-[0.9rem] font-bold text-[#0A1A2B] group-hover:text-[#0A7368] truncate">
                      {prevItem.nav}
                    </span>
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextItem && (
                <button
                  type="button"
                  onClick={() => onSelectWork(nextItem.id)}
                  className="group ml-auto inline-flex items-center gap-3 text-right transition-colors cursor-pointer min-w-0"
                >
                  <span className="min-w-0">
                    <small className="block text-[0.74rem] text-[#5A6F82] tabular-nums">
                      Sıradaki · {nextItem.num}
                    </small>
                    <span className="block font-display text-[0.9rem] font-bold text-[#0A1A2B] group-hover:text-[#0A7368] truncate">
                      {nextItem.nav}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0A1A2B] text-white transition-colors group-hover:bg-[#0A7368]">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
