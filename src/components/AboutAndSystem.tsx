import { Check } from 'lucide-react';
import { DAILY_ROUTINE, FOUNDER_SKILLS, SYSTEM_POINTS, SYSTEM_STEPS } from '../data/exportaData';

export default function AboutAndSystem() {
  return (
    <>
      {/* Founder / About Section */}
      <section id="hakkimizda" className="bg-white pt-16 sm:pt-24 scroll-mt-16" aria-labelledby="hakkimizda-h">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Portrait Column */}
            <div className="lg:col-span-3 lg:sticky lg:top-24">
              <figure className="flex flex-row lg:flex-col items-center lg:items-start gap-5">
                <div className="h-28 w-28 sm:h-32 sm:w-32 lg:h-auto lg:w-full lg:aspect-[4/5] shrink-0 overflow-hidden rounded-xl border border-[#DCE4EB] bg-[#F4F7F9]">
                  <img
                    src="/assets/aistudio/kurucu_2163fcec.jpg"
                    alt="Selim Çağıran, ExPorta kurucusu"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex flex-col gap-0.5">
                  <strong className="font-display text-[1.2rem] font-bold text-[#0A1A2B]">
                    Selim Çağıran
                  </strong>
                  <span className="text-[0.9rem] font-medium text-[#0A7368]">
                    ExPorta kurucusu
                  </span>
                  <span className="text-[0.85rem] text-[#5A6F82]">
                    Türkçe · Fransızca · İngilizce
                  </span>
                  <span className="text-[0.82rem] text-[#5A6F82]">
                    80’e yakın ülkeye ihracat
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Story + Skills */}
            <div className="lg:col-span-9">
              <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">
                ExPorta’yı kim kuruyor?
              </p>
              <h2
                id="hakkimizda-h"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
              >
                İhracatı sahada öğrendim.{' '}
                <span className="block text-[#0A7368]">Şimdi yapay zekâya öğretiyorum.</span>
              </h2>

              <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12">
                <div className="xl:col-span-7 space-y-4 text-[1rem] leading-[1.7] text-[#33485B] max-w-[65ch]">
                  <p>
                    15 yılı aşkın profesyonel dış ticaret deneyimimde 80’e yakın ülkeye ihracat
                    yürüttüm; bu ülkelerin 20’den fazlasını sahada ziyaret ettim, bazılarında
                    yaşayıp çalıştım. Mobilya, güneş enerjisi, elektrikli ev aletleri, inşaat
                    malzemeleri ve makine ithalat-ihracatı alanlarında; ihracat satışından
                    uluslararası müşteri ilişkilerine, pazar araştırmasından fiyat müzakerelerine ve
                    lojistik operasyonlara kadar farklı sorumluluklar üstlendim.
                  </p>
                  <p>
                    1996–2013 yılları arasında yurt dışında yaşadım ve çalıştım. Cezayir başta
                    olmak üzere Kuzey ve Batı Afrika’da; Burkina Faso, Senegal ve Fas gibi farklı
                    pazarlarda ticari faaliyetlerde bulundum. Çok uluslu firmalarda toplu konut ve
                    tramvay gibi büyük ölçekli projelerin danışmanlık, ihale, uluslararası
                    sözleşmeler ve müşteri ilişkileri süreçlerinde görev aldım; Türk ve yabancı
                    firmalara şirket kuruluşu, yatırım ve ticari süreçlerde destek verdim. İngilizce
                    ve Fransızca yürüttüğüm bu çalışmalar sayesinde farklı ülkelerin iş kültürlerini,
                    ticari dinamiklerini ve bürokratik süreçlerini yakından tanıdım.
                  </p>
                  <p>
                    Yıllar içinde şunu öğrendim: İhracatta başarı; doğru müşteriyi bulmak, pazarı
                    ve rekabet koşullarını anlamak, güven oluşturmak, doğru fiyatlandırma yapmak ve
                    bütün operasyonu etkin yönetmek kadar, müşteri ilişkilerini istikrarlı biçimde
                    sürdürmeye de bağlıdır. İlk temastan siparişe, siparişten uzun vadeli iş
                    ortaklığına kadar düzenli, disiplinli ve sabırlı takip gerekir.
                  </p>
                  <p>
                    İngiliz ve Fransız dili ve edebiyatı eğitimlerim sırasında geliştirdiğim
                    analitik düşünme, dil işleme ve öğrenme yaklaşımlarını, makine öğrenimi
                    alanındaki eğitimlerimle birleştirerek dış ticaret bilgisini yapay zekâya
                    aktarıyorum.
                  </p>
                  <p className="font-semibold text-[#0A1A2B]">
                    ExPorta’nın çıkış noktası tam olarak bu: Gerçek dış ticaret deneyimini yapay
                    zekâ ve teknolojiyle birleştirerek ihracatı daha erişilebilir, sistematik ve
                    verimli hale getirmek.
                  </p>
                  <p>
                    Ben Selim Çağıran. ExPorta’yı yalnızca bir yazılım olarak değil, yıllar içinde
                    edindiğim dış ticaret deneyiminin teknolojiye dönüşmüş hali olarak
                    geliştiriyorum.
                  </p>
                </div>

                {/* Expertise Matrix */}
                <div className="xl:col-span-5 space-y-7">
                  {FOUNDER_SKILLS.map((group) => (
                    <div key={group.title} className="pt-4 border-t border-[#0A1A2B]">
                      <h3 className="font-display text-[1.05rem] font-bold text-[#0A1A2B] mb-3">
                        {group.title}
                      </h3>
                      <ul className="space-y-2 text-[0.92rem] text-[#455A6E]">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 leading-snug">
                            <span
                              aria-hidden="true"
                              className="mt-[9px] h-[2px] w-2.5 shrink-0 bg-[#0A7368]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Band */}
        <div className="mt-16 sm:mt-24 border-y border-[#DCE4EB] bg-[#F4F7F9]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline">
              <div className="lg:col-span-3">
                <h3 className="font-display text-[1.35rem] font-bold text-[#0A1A2B]">Amacım</h3>
              </div>
              <div className="lg:col-span-9 space-y-4 text-[1.15rem] sm:text-[1.32rem] font-medium leading-[1.55] text-[#0F2438] max-w-[58ch]">
                <p>
                  Yıllar içinde sahada edindiğim ihracat tecrübesini ve bilgi birikimini
                  üreticilerle paylaşmak; küçük, orta ve büyük ölçekli firmaların uluslararası
                  pazarlara açılmasına, yeni müşteriler kazanmasına ve sürdürülebilir ihracat
                  büyümesi sağlamasına katkıda bulunmak.
                </p>
                <p>
                  Teknolojiyi ve yapay zekâyı kullanarak ihracat bilgisini daha erişilebilir hale
                  getirmek, Türk üreticilerinin küresel rekabet gücünü artırmak ve ülkemize daha
                  fazla döviz kazandırılmasına katkı sağlamak.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Overview & 4-Step Workflow */}
      <section id="sistem" className="bg-white py-16 sm:py-24 scroll-mt-16" aria-labelledby="sistem-h">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="text-[0.95rem] font-semibold text-[#5A6F82] mb-2">Sistem nedir?</p>
              <h2
                id="sistem-h"
                className="font-display text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0A1A2B]"
              >
                Firmanızı tanır, geçmişinizi hatırlar, ekibinizle birlikte çalışır.
              </h2>
              <p className="mt-5 text-[1.0625rem] leading-[1.65] text-[#465B6E] max-w-[58ch]">
                Biri 4, biri 2 kişilik dış ticaret ekibi bulunan farklı sektörlerdeki firmalarda
                aktif kullanılan ExPorta; ürünlerinize ve hedef ülkelerinize göre kurulur.
                Çalışanlarınızın yerini almaz, yükünü hafifletir.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pt-8">
              <ul className="grid gap-3 text-[0.95rem] text-[#1D3247]">
                {SYSTEM_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check
                      className="h-4 w-4 mt-[4px] shrink-0 text-[#0A7368]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 4-Step Visual Process Timeline */}
          <div className="mt-16 pt-10 border-t border-[#DCE4EB]">
            <h3 className="font-display text-[1.5rem] font-bold text-[#0A1A2B] mb-8">
              Nasıl çalışır?
            </h3>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
              {SYSTEM_STEPS.map((step, idx) => (
                <li key={step.num} className="flex flex-col group">
                  <div className="overflow-hidden rounded-xl border border-[#DCE4EB] bg-[#F4F7F9] aspect-[4/3]">
                    <img
                      src={step.image}
                      alt={step.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Animated Connector Line */}
                  <div className="relative flex items-center mt-5 mb-3" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-[#0A7368] shrink-0 ring-4 ring-[#0A7368]/10" />
                    {idx < SYSTEM_STEPS.length - 1 && (
                      <div className="relative hidden lg:block h-[2px] flex-1 bg-[#DCE4EB] overflow-hidden -mr-7 ml-2">
                        <span
                          className="relay-beam absolute inset-0"
                          style={{ animationDelay: `${idx * 0.9}s` }}
                        />
                      </div>
                    )}
                    {idx === SYSTEM_STEPS.length - 1 && (
                      <div className="hidden lg:block h-[2px] flex-1 bg-transparent ml-2" />
                    )}
                  </div>

                  <h4 className="font-display text-[1.2rem] font-bold text-[#0A1A2B] leading-snug">
                    <span className="font-mono text-[0.95rem] font-semibold text-[#0A7368] mr-2">
                      {step.num}
                    </span>
                    {step.title}
                  </h4>

                  <ul className="mt-3 space-y-1.5 text-[0.92rem] text-[#465B6E]">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-snug">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-[2px] w-2 shrink-0 bg-[#8FA3B5]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          {/* Active Daily Rhythm Strip */}
          <div className="mt-14 pt-10 border-t border-[#DCE4EB]">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
              <h3 className="font-display text-[1.35rem] font-bold text-[#0A1A2B]">
                Sahada her gün nasıl işler?
              </h3>
              <p className="text-[0.86rem] text-[#5A6F82]">
                Arka plandaki akış size sade ve onaylanabilir sonuçlar olarak yansır
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-[#DCE4EB] rounded-xl overflow-hidden bg-[#F8FAFC]">
              {DAILY_ROUTINE.map((step, idx) => (
                <div
                  key={step.title}
                  className={`p-5 flex flex-col gap-1.5 ${
                    idx > 0 ? 'border-t border-[#DCE4EB] lg:border-t-0 lg:border-l' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l' : ''} ${
                    idx >= 2 ? 'sm:border-t lg:border-t-0' : 'sm:border-t-0'
                  }`}
                >
                  <span className="font-mono text-[0.82rem] font-bold text-[#0A7368]">
                    {step.metric}
                  </span>
                  <h4 className="font-display text-[0.98rem] font-bold text-[#0A1A2B] leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[0.84rem] leading-relaxed text-[#465B6E]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
