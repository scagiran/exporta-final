import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, MessageCircle } from 'lucide-react';
import {
  AUDIENCE_ROLES,
  FAQ_ITEMS,
  FEE_POINTS,
  SETUP_STEPS,
} from '../data/exportaData';
import { BrandWordmark } from './Navbar';

interface DetailsAndContactProps {
  selectedPath: 'yeni' | 'mevcut' | '';
  onSelectPath: (path: 'yeni' | 'mevcut') => void;
  onNavigate: (hash: string) => void;
  prefilledProcess?: { label: string; seq: number } | null;
  onRequestPilot?: (label: string) => void;
}

export function AudienceSection() {
  return (
    <section
      id="kimler"
      className="border-t border-[#DCE4EB] bg-[#F4F7F9] py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="kimler-h"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-[680px] mb-12">
          <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">Kimler için?</p>
          <h2
            id="kimler-h"
            className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
          >
            İhracat yapan veya ihracata başlamak isteyen firmalar için.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {AUDIENCE_ROLES.map((role) => (
            <div key={role.title} className="pt-5 border-t border-[#0A1A2B] flex flex-col">
              <h3 className="font-display text-[1.3rem] font-bold text-[#0A1A2B] mb-4">
                {role.title}
              </h3>
              <ul className="space-y-2.5 text-[0.95rem] text-[#3C5064]">
                {role.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[2px] w-2.5 shrink-0 bg-[#0A7368]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <div className="pt-3.5 border-t border-[#CBD6E0]">
                  <span className="block text-[0.76rem] font-semibold text-[#0A7368]">
                    {role.sampleLabel}
                  </span>
                  <p className="mt-1 text-[0.88rem] font-medium text-[#0A1A2B] leading-snug">
                    {role.sampleView}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function DetailsAndContact({
  selectedPath,
  onSelectPath,
  onNavigate,
  prefilledProcess,
  onRequestPilot,
}: DetailsAndContactProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Form state
  const [product, setProduct] = useState('');
  const [country, setCountry] = useState('');
  const [notExporting, setNotExporting] = useState(false);
  const [processPain, setProcessPain] = useState('');
  const [company, setCompany] = useState('');
  const [formError, setFormError] = useState('');
  const [readyMessage, setReadyMessage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPath) {
      setReadyMessage(null);
    }
  }, [selectedPath]);

  useEffect(() => {
    if (prefilledProcess?.label) {
      setProcessPain(prefilledProcess.label);
      setReadyMessage(null);
    }
  }, [prefilledProcess]);

  const buildMessageText = () => {
    const lines = [
      'Merhaba, ExPorta ön görüşmesi için yazıyorum.',
      '',
      `Ne üretiyoruz: ${product.trim() || '-'}`,
      `Satış yapılan ülkeler: ${notExporting ? 'Henüz ihracat yapmıyoruz' : country.trim() || '-'}`,
      `Başlangıç odağı: ${
        selectedPath === 'yeni'
          ? 'Yeni müşteri arıyorum'
          : selectedPath === 'mevcut'
            ? 'Mevcut müşterilerimi analiz etmek istiyorum'
            : '-'
      }`,
      `En çok zaman kaybettiren süreç: ${processPain.trim() || '-'}`,
      `Firma adı: ${company.trim() || '-'}`,
    ];
    return lines.join('\n');
  };

  const whatsappHref = `https://wa.me/905358979761?text=${encodeURIComponent(
    buildMessageText()
  )}`;
  const mailtoHref = `mailto:info@exporta.tr?subject=${encodeURIComponent(
    'ExPorta ön görüşme'
  )}&body=${encodeURIComponent(buildMessageText())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product.trim()) {
      setFormError('Lütfen ne ürettiğinizi kısaca yazın.');
      setReadyMessage(null);
      return;
    }
    setFormError('');
    setReadyMessage(buildMessageText());
  };

  const leftFaqs = FAQ_ITEMS.slice(0, 5);
  const rightFaqs = FAQ_ITEMS.slice(5);

  return (
    <>
      {/* Setup Roadmap */}
      <section
        id="kurulum"
        className="border-t border-[#DCE4EB] bg-white py-16 sm:py-24 scroll-mt-16"
        aria-labelledby="kurulum-h"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
                Kurulum nasıl gerçekleşir?
              </p>
              <h2
                id="kurulum-h"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
              >
                Hazır bir kalıp değil, firmanızın ihtiyaçlarına göre yapılandırılan bir sistem.
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.65] text-[#455A6E] max-w-[52ch]">
                <b className="text-[#0A1A2B]">Her şeyi aynı anda kurmak zorunda değilsiniz.</b>{' '}
                Önce en çok zaman kaybettiren veya ticari fırsat kaçırmanıza neden olan süreçten
                başlayabilirsiniz.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ol className="divide-y divide-[#DCE4EB] border-y border-[#DCE4EB]">
                {SETUP_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-center gap-4 py-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#0A7368] font-mono text-[0.82rem] font-bold text-[#0A7368]">
                      {idx + 1}
                    </span>
                    <span className="text-[0.98rem] font-medium text-[#0A1A2B]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Section */}
      <section
        id="ucret"
        className="border-t border-[#DCE4EB] bg-[#F4F7F9] py-16 sm:py-24 scroll-mt-16"
        aria-labelledby="ucret-h"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
                Ücret nasıl belirlenir?
              </p>
              <h2
                id="ucret-h"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
              >
                Bir kez kurulum, ardından aylık hizmet.
              </h2>

              <ul className="mt-6 space-y-2.5 text-[0.96rem] text-[#1D3247]">
                {FEE_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden="true"
                      className="mt-[10px] h-[2px] w-2.5 shrink-0 bg-[#0A7368]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#iletisim"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#iletisim');
                }}
                className="mt-8 inline-flex min-h-[50px] items-center gap-2 rounded-md bg-[#0A7368] px-6 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#085A51]"
              >
                <span>Firmanıza özel teklif isteyin</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#DCE4EB] bg-white p-7 sm:p-10 shadow-[0_14px_36px_-22px_rgba(10,26,43,0.16)]">
              <p className="pb-3 border-b border-[#0A1A2B] font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                Neler dahil?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-2.5">
                    <h3 className="font-display text-[1.2rem] font-bold text-[#0A1A2B]">
                      Kurulum
                    </h3>
                    <span className="text-[0.8rem] text-[#5A6F82]">Tek seferlik</span>
                  </div>
                  <ul className="divide-y divide-[#E7ECF1] border-t border-[#E7ECF1] text-[0.93rem] text-[#3C5064]">
                    {[
                      'Firma dosyası',
                      'Hedef pazar seçimi',
                      'Kayıtlarınızın hazırlanması',
                      'Seçtiğiniz işlerin kurulması',
                      'Ekibinizin eğitimi',
                    ].map((item) => (
                      <li key={item} className="py-2.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-2.5">
                    <h3 className="font-display text-[1.2rem] font-bold text-[#0A1A2B]">
                      Aylık hizmet
                    </h3>
                    <span className="text-[0.8rem] text-[#5A6F82]">Sürekli</span>
                  </div>
                  <ul className="divide-y divide-[#E7ECF1] border-t border-[#E7ECF1] text-[0.93rem] text-[#3C5064]">
                    {[
                      'Sistem bakımı ve güncel tutma',
                      'Yeni hedef pazar uyarlamaları',
                      'İş akışı ve şablon iyileştirmeleri',
                      'Ülke kuralı ve belge güncellemeleri',
                      'Ekibinize düzenli teknik destek',
                    ].map((item) => (
                      <li key={item} className="py-2.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#DCE4EB] bg-[#F8FAFC] -mx-7 sm:-mx-10 px-7 sm:px-10 py-5 rounded-b-none">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-display text-[1rem] font-bold text-[#0A1A2B]">
                      Önce denemek isteyenler için: Tek pazarlık pilot başlangıç
                    </p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-[#455A6E] max-w-[50ch]">
                      Aylık sürece bağlanmadan önce tek hedef ülke için alıcı araştırması veya tek
                      seferlik geçmiş satış analiziyle başlayabilirsiniz.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (onRequestPilot) {
                        onRequestPilot('Tek pazarlık pilot başlangıç / satış analizi');
                      } else {
                        onNavigate('#iletisim');
                      }
                    }}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#0A7368] bg-white px-4 py-2.5 text-[0.86rem] font-semibold text-[#0A7368] transition-colors hover:bg-[#0A7368] hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    <span>Pilot için yazın</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-[#0A1A2B] space-y-2 text-[0.9rem] leading-relaxed">
                <p className="font-semibold text-[#0A1A2B]">
                  Sistem firmanızın kendi hesapları ve çalışma düzeni içinde kurulur; teknik
                  gereksinimler, kapsam ve tüm koşullar görüşme sonrası yazılı teklifte
                  netleştirilir.
                </p>
                <p className="text-[#4B5E70]">
                  Çalışma başında karşılıklı gizlilik sözleşmesi (NDA) imzalanır. Fiyat teklifi ve
                  ihracat belgesi hazırlığının kapsamını yazılı teklifimizde belirtiriz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="sss" className="bg-white py-16 sm:py-24 scroll-mt-16" aria-labelledby="sss-h">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[640px] mb-10 sm:mb-14">
            <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
              Başka ne merak ediyorsunuz?
            </p>
            <h2
              id="sss-h"
              className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
            >
              Sık sorulan sorular
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 items-start">
            {[leftFaqs, rightFaqs].map((col, colIdx) => (
              <div key={colIdx} className="divide-y divide-[#DCE4EB] border-y border-[#DCE4EB]">
                {col.map((item, idx) => {
                  const globalIdx = colIdx * 5 + idx;
                  const isOpen = openFaq === globalIdx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : globalIdx)}
                        className="flex w-full min-h-[62px] items-center justify-between gap-4 py-4 text-left font-display text-[1.05rem] font-semibold text-[#0A1A2B] hover:text-[#0A7368] transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0A7368] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-5 text-[0.95rem] leading-[1.65] text-[#455A6E] max-w-[62ch]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Lead Capture Section */}
      <section
        id="iletisim"
        className="border-t border-[#DCE4EB] bg-[#F4F7F9] py-16 sm:py-24 scroll-mt-16"
        aria-labelledby="iletisim-h"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Direct Info + Warehouse Photo */}
            <div className="lg:col-span-5">
              <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">İlk adım ne?</p>
              <h2
                id="iletisim-h"
                className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
              >
                İhracat hedefinizi birlikte değerlendirelim.
              </h2>
              <p className="mt-4 text-[0.98rem] text-[#455A6E] leading-relaxed">
                İlk görüşme için satış dosyanızı veya müşteri listenizi göndermeniz gerekmez.
              </p>
              <p className="mt-2.5 text-[0.9rem] font-medium text-[#0A7368]">
                Çalışmaya geçildiğinde karşılıklı gizlilik sözleşmesi (NDA) imzalanır.
              </p>

              <ul className="mt-8 divide-y divide-[#DCE4EB] border-y border-[#DCE4EB]">
                <li className="py-4">
                  <span className="block text-[0.8rem] text-[#5A6F82]">WhatsApp</span>
                  <a
                    href="https://wa.me/905358979761?text=Merhaba%2C%20ExPorta%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fmesi%20i%C3%A7in%20yaz%C4%B1yorum."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-0.5 font-display text-[1.4rem] sm:text-[1.6rem] font-bold text-[#0A1A2B] hover:text-[#0A7368] transition-colors"
                  >
                    +90 535 897 97 61
                  </a>
                </li>
                <li className="py-4">
                  <span className="block text-[0.8rem] text-[#5A6F82]">E-posta</span>
                  <a
                    href="mailto:info@exporta.tr?subject=ExPorta%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme"
                    className="inline-flex items-center gap-2 mt-0.5 font-display text-[1.4rem] sm:text-[1.6rem] font-bold text-[#0A1A2B] hover:text-[#0A7368] transition-colors"
                  >
                    info@exporta.tr
                  </a>
                </li>
              </ul>

              <div className="mt-8 overflow-hidden rounded-xl border border-[#DCE4EB] bg-white aspect-[16/10] shadow-[0_12px_30px_-18px_rgba(10,26,43,0.22)]">
                <img
                  src="/src/assets/images/container_loading_export_1798587652038.jpg"
                  alt="İhracat liman sahasında konteynere forkliftle palet yüklemesi ve yükleme kontrolü."
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Enquiry Form Card */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-2xl border border-[#DCE4EB] bg-white p-6 sm:p-10 shadow-[0_18px_42px_-24px_rgba(10,26,43,0.18)]"
              noValidate
            >
              <p className="pb-3 border-b border-[#0A1A2B] font-display text-[1.45rem] font-bold text-[#0A1A2B]">
                Ön görüşme
              </p>

              <div className="mt-6 space-y-5">
                <label className="block">
                  <span className="block text-[0.92rem] font-semibold text-[#0A1A2B] mb-2">
                    Ne üretiyorsunuz?
                  </span>
                  <input
                    id="urun"
                    type="text"
                    required
                    maxLength={120}
                    value={product}
                    onChange={(e) => {
                      setProduct(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Örneğin çelik kapı"
                    className="h-[50px] w-full rounded-md border border-[#8FA3B5] bg-white px-4 text-[0.96rem] text-[#0A1A2B] placeholder:text-[#7A8E9F] focus:border-[#0A7368] focus:ring-2 focus:ring-[#0A7368]/15 focus:outline-none"
                  />
                </label>

                <div>
                  <label htmlFor="ulke" className="block text-[0.92rem] font-semibold text-[#0A1A2B] mb-2">
                    Hangi ülkelere satış yapıyorsunuz?
                  </label>
                  <input
                    id="ulke"
                    type="text"
                    maxLength={120}
                    disabled={notExporting}
                    value={notExporting ? '' : country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Örneğin Fransa"
                    className="h-[50px] w-full rounded-md border border-[#8FA3B5] bg-white px-4 text-[0.96rem] text-[#0A1A2B] placeholder:text-[#7A8E9F] disabled:bg-[#F1F5F9] disabled:text-[#7A8E9F] focus:border-[#0A7368] focus:ring-2 focus:ring-[#0A7368]/15 focus:outline-none"
                  />
                  <label className="mt-2.5 inline-flex items-center gap-2.5 text-[0.9rem] text-[#3C5064] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notExporting}
                      onChange={(e) => setNotExporting(e.target.checked)}
                      className="h-4 w-4 accent-[#0A7368] rounded"
                    />
                    <span>Henüz ihracat yapmıyorum</span>
                  </label>
                </div>

                <fieldset>
                  <legend className="block text-[0.92rem] font-semibold text-[#0A1A2B] mb-2">
                    Nereden başlayalım?
                  </legend>
                  <div className="divide-y divide-[#DCE4EB] rounded-md border border-[#8FA3B5] overflow-hidden">
                    {[
                      { val: 'yeni' as const, label: 'Yeni müşteri arıyorum' },
                      {
                        val: 'mevcut' as const,
                        label: 'Mevcut müşterilerimi analiz etmek istiyorum',
                      },
                    ].map((opt) => (
                      <label
                        key={opt.val}
                        className={`flex min-h-[50px] items-center gap-3 px-4 py-2.5 text-[0.95rem] cursor-pointer transition-colors ${
                          selectedPath === opt.val
                            ? 'bg-[#EAF4F2] font-semibold text-[#0A1A2B]'
                            : 'bg-white text-[#3C5064] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="ilgi"
                          value={opt.val}
                          checked={selectedPath === opt.val}
                          onChange={() => onSelectPath(opt.val)}
                          className="h-4 w-4 accent-[#0A7368]"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="block text-[0.92rem] font-semibold text-[#0A1A2B] mb-2">
                    İhracat operasyonunuzda en çok zaman kaybettiren süreç hangisi?
                  </span>
                  <input
                    id="surec"
                    type="text"
                    maxLength={160}
                    value={processPain}
                    onChange={(e) => setProcessPain(e.target.value)}
                    placeholder="Örneğin teklif takibi"
                    className="h-[50px] w-full rounded-md border border-[#8FA3B5] bg-white px-4 text-[0.96rem] text-[#0A1A2B] placeholder:text-[#7A8E9F] focus:border-[#0A7368] focus:ring-2 focus:ring-[#0A7368]/15 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-[0.92rem] font-semibold text-[#0A1A2B] mb-2">
                    Firma adı
                  </span>
                  <input
                    id="firma-adi"
                    type="text"
                    maxLength={120}
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="h-[50px] w-full rounded-md border border-[#8FA3B5] bg-white px-4 text-[0.96rem] text-[#0A1A2B] focus:border-[#0A7368] focus:ring-2 focus:ring-[#0A7368]/15 focus:outline-none"
                  />
                </label>
              </div>

              {formError && (
                <p className="mt-4 text-[0.88rem] font-semibold text-[#B43422]" role="alert">
                  {formError}
                </p>
              )}

              {readyMessage && (
                <div className="mt-5 rounded-lg border border-[#0A7368]/30 bg-[#EAF4F2] p-4 text-[0.88rem] text-[#0A3D37]">
                  <div className="flex items-center gap-2 font-semibold mb-1.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0A7368]" />
                    <span>Mesajınız hazırlandı</span>
                  </div>
                  <p className="text-[#234844] mb-3">
                    Aşağıdaki bağlantılarla WhatsApp veya e-posta üzerinden doğrudan
                    gönderebilirsiniz.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#0A7368] px-4 py-2 text-[0.85rem] font-semibold text-white hover:bg-[#085A51]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp’ta aç</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-md border border-[#0A1A2B] bg-white px-4 py-2 text-[0.85rem] font-semibold text-[#0A1A2B] hover:bg-[#0A1A2B] hover:text-white"
                    >
                      <Mail className="h-4 w-4" />
                      <span>E-postada aç</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#0A7368] px-5 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#085A51] cursor-pointer whitespace-nowrap"
                >
                  <span>WhatsApp’tan gönderin</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-[#0A1A2B] bg-white px-5 py-3 text-[0.95rem] font-semibold text-[#0A1A2B] transition-colors hover:bg-[#0A1A2B] hover:text-white whitespace-nowrap"
                >
                  <span>E-posta ile gönderin</span>
                </a>
              </div>

              <p className="mt-4 text-[0.82rem] text-[#5A6F82]">
                Bu form bilgi saklamaz. Yazdıklarınız WhatsApp’a ya da e-postanıza aktarılır, siz
                gönderirsiniz.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#0A1A2B] text-white pt-14 pb-9">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5">
              <BrandWordmark />
              <p className="mt-4 text-[0.98rem] font-semibold text-white max-w-[30ch]">
                Firmanıza özel yapay zekâ destekli ihracat sistemi
              </p>
              <p className="mt-2 text-[0.9rem] text-[#B8C9D9]">
                Alıcı araştırmasından son ödemeye kadar.
              </p>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-display text-[1.1rem] font-bold text-white mb-4">Bu sayfada</h2>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.9rem] text-[#CBD8E4]">
                {[
                  { href: '#hakkimizda', label: 'Hakkımızda' },
                  { href: '#analiz', label: 'Satış analizi' },
                  { href: '#sistem', label: 'Sistem' },
                  { href: '#kimler', label: 'Kimler için' },
                  { href: '#kazanc', label: 'Kazanımlar' },
                  { href: '#kurulum', label: 'Kurulum' },
                  { href: '#neler', label: 'Neler yapar' },
                  { href: '#ucret', label: 'Ücret' },
                  { href: '#vaka', label: 'Örnekler' },
                  { href: '#sss', label: 'SSS' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.href);
                      }}
                      className="hover:text-[#2DD4BF] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-display text-[1.1rem] font-bold text-white mb-4">İletişim</h2>
              <ul className="space-y-2.5 text-[0.92rem] text-[#CBD8E4]">
                <li>
                  <a
                    href="https://wa.me/905358979761?text=Merhaba%2C%20ExPorta%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fmesi%20i%C3%A7in%20yaz%C4%B1yorum."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2DD4BF] transition-colors"
                  >
                    WhatsApp: +90 535 897 97 61
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@exporta.tr?subject=ExPorta%20%C3%B6n%20g%C3%B6r%C3%BC%C5%9Fme"
                    className="hover:text-[#2DD4BF] transition-colors"
                  >
                    E-posta: info@exporta.tr
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p className="pt-6 text-[0.82rem] text-[#9FB2C5]">
            © 2026 ExPorta. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </>
  );
}
