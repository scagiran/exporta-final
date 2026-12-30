export type StageName =
  | 'Hazırlık'
  | 'Alıcı ve İlk Temas'
  | 'Teklif ve Sipariş'
  | 'Sevkiyat ve Yönetim';

export const STAGE_ORDER: StageName[] = [
  'Hazırlık',
  'Alıcı ve İlk Temas',
  'Teklif ve Sipariş',
  'Sevkiyat ve Yönetim',
];

export interface WorkItem {
  id: string;
  num: string;
  stage: StageName;
  nav: string;
  pain: string;
  lead: string;
  bullets: string[];
  output: string;
  control: string;
  sampleId: string;
}

export const HERO_POINTS = [
  'Ürününüzü satabilecek ithalatçı ve distribütörleri araştırır',
  'Potansiyel müşterileri ürününüze ve hedef pazarınıza göre değerlendirir',
  'İlk iletişim mesajlarını alıcının dilinde hazırlar',
  'Görüşmeleri, teklifleri ve takip tarihlerini kayıt altında tutar',
  'Sipariş, cari ve alacak takibini; tasnifli belge ve L/C kontrolünü destekler',
  'Fiyatı, müşteriyi ve gönderilecek mesajı siz onaylarsınız',
];

export const FOUNDER_SKILLS = [
  {
    title: 'Uluslararası deneyim',
    items: [
      '15 yılı aşkın profesyonel dış ticaret deneyimi',
      '80’e yakın ülkeye ihracat; 20’den fazla ülkede saha ziyareti ve çalışma',
      'Mobilya, güneş enerjisi, elektrikli ev aletleri, inşaat malzemeleri ve makine',
      'Toplu konut ve tramvay gibi büyük projelerde ihale ve sözleşme süreçleri',
      'Cezayir, Fas, Senegal ve Burkina Faso başta olmak üzere Afrika saha deneyimi',
      'İngilizce ve Fransızca uluslararası iş iletişimi',
    ],
  },
  {
    title: 'İhracat uzmanlığı',
    items: [
      'Pazar ve rakip araştırması',
      'İthalatçı ve distribütör bulma',
      'Fiyatlandırma ve müzakere',
      'Müşteri ilişkileri ve düzenli takip',
      'İhracat belgeleri ve sevkiyat yönetimi',
      'Ürün geliştirme ve üretim koordinasyonu',
    ],
  },
  {
    title: 'Teknoloji',
    items: [
      'Yapay zekâ destekli yazılım geliştirme',
      'Makine öğrenimi alanında eğitim',
      'Çok dilli ticari iletişim',
      'Dış ticaret süreçlerinin dijitalleştirilmesi',
    ],
  },
];

export const SYSTEM_POINTS = [
  'Ürünlerinizi ve üretim kapasitenizi öğrenir',
  'Hedef ülkelerinizi ve müşteri profilinizi tanımlar',
  'Geçmiş satış ve müşteri kayıtlarınızı değerlendirir',
  'İzin verdiğiniz yazışmaları ve müşteri bilgilerini işler',
  'Takip tarihlerini ve bekleyen işleri gösterir',
  'Teklif, sipariş, cari/alacak ve belge/L/C süreçlerini destekler',
  'Her aşamada insan kontrolünü korur',
];

export const SYSTEM_STEPS = [
  {
    num: '01',
    title: 'Sistem firmanızı tanısın',
    image: '/src/assets/images/step_share_factory_1798580499289.jpg',
    alt: 'Modern üretim tesisinde çelik profil örnekleri ve teknik katalog inceleniyor.',
    items: [
      'Ürün kataloğunuz',
      'Üretim kapasiteniz',
      'Hedef ülkeleriniz',
      'Fiyat listeniz',
      'Geçmiş müşteri ve satış kayıtlarınız (varsa)',
    ],
  },
  {
    num: '02',
    title: 'ExPorta sistemimiz hazırlasın',
    image: '/src/assets/images/step_prepare_desk_1798580499010.jpg',
    alt: 'Çalışma masasında ihracat grafikleri ve dünya haritası açık dizüstü bilgisayar.',
    items: [
      'Potansiyel alıcıları araştırır',
      'Firmaları sınıflandırır',
      'Geçmiş satışları analiz eder',
      'İlk iletişim taslaklarını oluşturur',
      'Teklif, belge seti ve L/C kontrol listesini hazırlar',
    ],
  },
  {
    num: '03',
    title: 'Dış ticaret uzmanı değerlendirsin',
    image: '/src/assets/images/step_review_experts_1798580500223.jpg',
    alt: 'İki dış ticaret uzmanı hedef pazar haritası ve dosyaları birlikte inceliyor.',
    items: [
      'Alıcının ürününüze uygunluğunu inceler',
      'Eksik sertifika, L/C çelişkisi ve bayi çakışmasını işaretler',
      'Ticari riskleri ve sorulması gereken soruları ortaya çıkarır',
    ],
  },
  {
    num: '04',
    title: 'Son kararı siz verin',
    image: '/src/assets/images/step_approve_contract_1798580500381.jpg',
    alt: 'Yönetici ihracat belgesini dolma kalemle onaylıyor.',
    items: [
      'Alıcıyı seçersiniz',
      'Fiyatı belirlersiniz',
      'Mesajı ve paylaşılacak belgeleri onaylarsınız',
      'Gönderim kararını verirsiniz',
    ],
  },
];

export const DAILY_ROUTINE = [
  {
    metric: '01 · Tarama',
    title: 'Günlük aday ve öncelik',
    detail: 'Hedef kriterlere göre yeni firmaları bulur, uygunluk derecesi verip önem sırasına dizer.',
  },
  {
    metric: '02 · Doğrulama',
    title: 'İletişim kalite kontrolü',
    detail: 'Çalışmayan veya geçersiz adresleri eleyerek alan adınızın ve gönderim itibarınızın korunmasını sağlar.',
  },
  {
    metric: '03 · Onay',
    title: 'Ülkeye özel taslaklar',
    detail: 'Her firmaya kendi dilinde yazar; yalnızca sizin onayladığınız mesajları e-posta taslaklarına alır.',
  },
  {
    metric: '04 · Gönderim',
    title: 'Spam korumalı tempo',
    detail: 'Onaylı listeyi tek seferde değil, belirlenen güvenli aralıklarla kademeli olarak iletir.',
  },
  {
    metric: '05 · Takip',
    title: 'Düzenli yanıt izleme',
    detail: 'Gelen cevapları okuyup özetler ve sıradaki adım için öneri sunar; son karar sizde kalır.',
  },
];

export const GAINS_ITEMS = [
  {
    title: 'Yeni pazarlara ulaşın',
    featured: true,
    items: [
      'Ürününüz için yeni ithalatçılar araştırılır',
      'Distribütör ve toptancılar ayrıştırılır',
      'Hedef pazarlara uygun müşteri listeleri oluşturulur',
      'Dil engeli nedeniyle ulaşamadığınız pazarlara açılmanız desteklenir',
    ],
    cta: 'Alıcıyı nasıl bulduğunu görün',
    target: '#alici',
    kind: 'work' as const,
    workId: 'alici',
  },
  {
    title: 'Müşteri takibini aksatmayın',
    featured: true,
    items: [
      'Cevapsız teklifler belirlenir',
      'Takip tarihleri hatırlatılır',
      'Son görüşmeler ve fiyatlar kayıt altında tutulur',
      'Uzun süredir sipariş vermeyen müşteriler tespit edilir',
    ],
    cta: 'Takibi nasıl yaptığını görün',
    target: '#takip',
    kind: 'work' as const,
    workId: 'takip',
  },
  {
    title: 'Mevcut müşterilerinizden daha fazla verim alın',
    featured: false,
    items: [
      'Müşteri bazında satış geçmişi incelenir',
      'Alımı azalan müşteriler belirlenir',
      'Yeniden iletişim kurulabilecek müşteriler sıralanır',
      'Ürün bazında yeni satış fırsatları araştırılır',
    ],
    cta: 'Örnek analizde görün',
    target: '#analiz',
    kind: 'analysis' as const,
    analysisTab: 'duranlar' as const,
  },
  {
    title: 'Operasyonel hataları azaltın',
    featured: false,
    items: [
      'Teklif, fatura ve belge setleri tek veriden hazırlanır',
      'Akreditifli (L/C) işlemlerde metin incelenir, kontrol listesi çıkarılır',
      'Sipariş, koli, ağırlık ve tutar farkları yüklemeden önce yakalanır',
      'Gemi kaçırma, ardiye ve banka rezerv riskleri azaltılır',
    ],
    cta: 'Belge seti ve L/C kontrolünü görün',
    target: '#belgeler',
    kind: 'work' as const,
    workId: 'belgeler',
  },
  {
    title: 'İşletmenizin hafızasını oluşturun',
    featured: false,
    items: [
      'Müşteri geçmişi korunur',
      'Teklif ve yazışmalar kayıt altına alınır',
      'Çalışan değişikliklerinde bilgi kaybı azaltılır',
      'Bekleyen işler ve sorumluluklar görünür hale gelir',
    ],
    cta: 'Firma dosyası örneğini açın',
    target: '#vaka',
    kind: 'sample' as const,
    sampleId: 'firma',
  },
];

/** Ordered strictly in chronological export workflow matching SAMPLE_TABS 1-to-1 */
export const WORK_ITEMS: WorkItem[] = [
  // 1. Hazırlık
  {
    id: 'firma',
    num: '01',
    stage: 'Hazırlık',
    nav: 'Firmanızı öğrenir',
    pain: 'Aynı ürünün ağırlığı her dosyada farklı yazıyor.',
    lead: 'Katalog, kapasite, sertifika, ağırlık ve teslim koşullarınızı tek bir firma dosyasında toplar; tüm ekipler aynı doğru bilgiyi kullanır.',
    bullets: [
      'Ürün teknik özelliklerini ve model listelerini düzenler',
      'Minimum sipariş miktarı ve üretim kapasitesini kaydeder',
      'Geçerli belgeleri ve eksik sertifikaları görünür kılar',
      'Çalışan değişse bile kurumsal hafızayı korur',
      'Her taslakta güncel ve doğrulanmış firma bilgisini kullanır',
    ],
    output: 'Tek kaynak Firma Dosyası (DOCX)',
    control: 'Eksik teknik veri tahmin edilmez, size sorulur',
    sampleId: 'firma',
  },
  {
    id: 'sartlar',
    num: '02',
    stage: 'Hazırlık',
    nav: 'Ülke şartlarını araştırır',
    pain: 'Hangi belgenin gerektiği, alıcı isteyince öğreniliyor.',
    lead: 'Hedef ülkenin ithalat gerekliliklerini, zorunlu belgelerini ve etiket kurallarını ilk mesajdan önce çıkarır.',
    bullets: [
      'Zorunlu ürün sertifikalarını ve test raporlarını belirler',
      'Belgelerinizin hangi modelleri kapsadığını karşılaştırır',
      'Etiket, kullanım kılavuzu ve dil gereksinimlerini listeler',
      'Gümrük vergisi ve ticaret anlaşmalarını kontrol eder',
      'Eksik belge varsa o ürünün tanıtımını durdurmanızı önerir',
    ],
    output: 'Ülke İthalat Şartları Raporu (PDF)',
    control: 'Belgesiz model satış mesajına alınmaz',
    sampleId: 'sartlar',
  },
  {
    id: 'kultur',
    num: '03',
    stage: 'Hazırlık',
    nav: 'İş kültürüne uyum sağlar',
    pain: 'Almanya’ya yazılan mesaj Fas’a da aynen gidiyor.',
    lead: 'Hitap biçiminden arama saatine, ilk mesajdaki üsluptan resmî tatil ve çalışma takvimine kadar her ülkeye özel not hazırlar.',
    bullets: [
      'Ülkeye göre resmî hitap ve yazışma tonunu belirler',
      'İlk temasta hukuki ve ticari hassasiyetleri hatırlatır',
      'Çalışma saatleri, öğle molası ve dönem farklarını gösterir',
      'Yüz yüze görüşme ve WhatsApp alışkanlıklarını özetler',
      'Hedef ülkenize göre güncel kaynaklardan not çıkarır',
    ],
    output: 'Hedef Ülke İş Kültürü Notu (DOCX)',
    control: 'Kurulumda güncel yerel kaynaklarla doğrulanır',
    sampleId: 'kultur',
  },
  // 2. Alıcı ve İlk Temas
  {
    id: 'alici',
    num: '04',
    stage: 'Alıcı ve İlk Temas',
    nav: 'Pazarı ve alıcıyı bulur',
    pain: 'Kapasite var ama yeni müşteri gelmiyor.',
    lead: 'Ürününüzü satabilecek firmaları araştırır. İlgisiz firmaları ve rakipleri eler, kalanları öncelik sırasına koyar.',
    bullets: [
      'Hedef pazarlarda potansiyel ithalatçıları araştırır',
      'Distribütör, toptancı ve perakendecileri sınıflandırır',
      'Aday firmaları uygunluklarına göre önceliklendirir',
      'İletişim bilgilerini ve alan adı (DNS) geçerliliğini kontrol eder',
      'Rakip, mevcut bayi ve müşteri çakışmalarını kontrol eder',
    ],
    output: 'A / B / C Sınıflı Aday Alıcı Listesi (XLSX)',
    control: 'Hangi firmaya yazılacağını siz seçersiniz',
    sampleId: 'alici',
  },
  {
    id: 'mesaj',
    num: '05',
    stage: 'Alıcı ve İlk Temas',
    nav: 'Alıcının dilinde yazar',
    pain: 'Dil engeli yüzünden o ülkeye yazılamıyor.',
    lead: 'Ekibiniz konuşmadığı dillerde de her firmaya özel yazar. Onayladığınız mesajlar e-posta taslaklarına alınır ve spama düşmemek için kademeli olarak gönderilir.',
    bullets: [
      'İngilizce, Fransızca, Almanca ve diğer dillerde firmaya özel taslak hazırlar',
      'Yalnızca onayınızdan geçen mesajları e-posta taslaklarına aktarır',
      'Onaylanan mesajları spama düşmemek için güvenli aralıklarla gönderir',
      'Gelen yanıtları düzenli okuyup özet ve cevap taslağı önerir',
      'İtirazlarda raf kaybı, alternatif tedarik veya deneme siparişi önerir',
      'Otomatik gönderimler onayınız olmadan yapılmaz',
    ],
    output: 'Çift Dilli İlk Temas / Cevap Taslağı (E-posta)',
    control: 'Otomatik gönderim yalnızca onayınızla çalışır',
    sampleId: 'mesaj',
  },
  {
    id: 'takip',
    num: '06',
    stage: 'Alıcı ve İlk Temas',
    nav: 'Alıcıyı takip eder',
    pain: 'Teklif gitti, yoğunluktan takibe sıra gelmedi.',
    lead: 'Kime ne yazıldığı, ne cevap geldiği ve sırada ne olduğu alıcının dosyasında yazar. Günü gelen takip ajandanızda görünür.',
    bullets: [
      'İlk iletişimden sonraki takip tarihlerini kaydeder',
      'Cevapsız teklifleri listeler',
      'Geciken görüşmeleri öne çıkarır',
      'E-posta ve aktarılan WhatsApp yazışmalarını özetler',
      'Sipariş süreci başlayana kadar düzenli takip desteği sunar',
    ],
    output: 'Canlı Müşteri Takip Çizelgesi (XLSX)',
    control: 'Görüşme sıklığı ve tonu ekibinizin kontrolündedir',
    sampleId: 'takip',
  },
  // 3. Teklif ve Sipariş
  {
    id: 'teklif',
    num: '07',
    stage: 'Teklif ve Sipariş',
    nav: 'Fiyat ve teklif hazırlar',
    pain: 'Alıcı “rakip ucuz” diyor, kıyaslayacak rakam yok.',
    lead: 'Yalnız fabrika çıkış fiyatını değil; navlun, vergi ve teslim şekliyle alıcının eline geçen maliyeti kıyaslar.',
    bullets: [
      'FOB, CIF, EXW ve DDP bazında maliyet ve marj analizi yapar',
      'Gerçekleşmiş satış ortalamasını kabul edilmemiş tekliflerden ayırır',
      'Bölgesel navlun ve gümrük avantajlarını gösterir',
      'Profesyonel proforma fatura ve teklif taslağı oluşturur',
      'Fiyat ve iskonto onayı her zaman sizde kalır',
    ],
    output: 'Proforma Fatura ve Maliyet Tablosu (PDF)',
    control: 'Fiyat, vade ve iskonto onayı sizdedir',
    sampleId: 'teklif',
  },
  {
    id: 'siparis',
    num: '08',
    stage: 'Teklif ve Sipariş',
    nav: 'Sipariş, cari ve alacak takibi',
    pain: 'Hangi müşteriden ne kadar alacağımız kaldı?',
    lead: 'Siparişleri üretimden yüklemeye, müşteri cari hesabını ise avanstan vade ve tahsilata kadar tek kayıt düzeninde izler.',
    bullets: [
      'Onaylanan proforma üzerinden siparişi açar ve revizyonları kaydeder',
      'Müşteri bazlı cari hesap, avans, ara ödeme ve açık alacakları gösterir',
      'Vadesi yaklaşan veya geciken tahsilatları öncelikli olarak uyarır',
      'Yükleme, teslim ve evrak gönderim tarihlerini takip eder',
      'Muhasebe programınızla çakışmadan yanında düzenli kontrol sağlar',
    ],
    output: 'Sipariş, Cari Hesap ve Alacak Takibi (XLSX)',
    control: 'Muhasebe programınızla çakışmaz, yanında çalışır',
    sampleId: 'siparis',
  },
  // 4. Sevkiyat ve Yönetim
  {
    id: 'belgeler',
    num: '09',
    stage: 'Sevkiyat ve Yönetim',
    nav: 'Belge seti ve L/C kontrolü',
    pain: 'Tek evrak hatası gemiyi kaçırtır, akreditifi yakar.',
    lead: 'Fatura, çeki listesi ve yükleme belge setlerini aynı sipariş verisiyle oluşturur; müşteri klasörlerini otomatik tasnif edip gümrük, banka, nakliyeci ve müşteri için ayrı klasörlerde hazırlar.',
    bullets: [
      'Müşteri klasörlerini teklif, revizyon, yazışma ve evrak olarak tasnif eder',
      'Gümrük, banka, nakliyeci, müşteri ve muhasebe setlerini ayrı klasörlerde toplar',
      'Akreditifli (L/C) işlemlerde metni inceler ve kontrol listesi çıkarır',
      'Adet, koli, net/brüt ağırlık, dara ve VGM çapraz kontrolü yapar',
      'Önceki belge sürümlerini saklar; gemi kaçırma ve rezerv riskini azaltır',
    ],
    output: 'Tasnifli Belge Seti ve L/C Kontrol Listesi (PDF)',
    control: 'Fark veya L/C çelişkisi yükleme öncesi uyarılır',
    sampleId: 'belgeler',
  },
  {
    id: 'rapor',
    num: '10',
    stage: 'Sevkiyat ve Yönetim',
    nav: 'Her ay rapor verir',
    pain: '“İhracat nasıl gidiyor?” sorusuna hemen cevap yok.',
    lead: 'Kaç alıcı bulundu, kaçına ulaşıldı, kim ne istedi ve sıradaki adım ne? Ay sonunda tek sayfada önünüze gelir.',
    bullets: [
      'Doğrulanan, ulaşılan ve ilgilenen alıcı sayılarını özetler',
      'Açık tekliflerin durumunu ve bekleyen yanıtları sıralar',
      'Geciken takip tarihlerini ve öncelikli işleri gösterir',
      'Bir sonraki ayın hedef pazar ve eylem önerilerini sunar',
      'Raporlar sade, okunabilir ve yönetici dostu hazırlanır',
    ],
    output: 'Tek Sayfa Yönetici Özeti (PDF)',
    control: 'Gerçek kayıtlarla hazırlanır, abartı içermez',
    sampleId: 'rapor',
  },
];

export const MULTILINGUAL_LETTERS = {
  tr: {
    safe: `Merhaba,\n\nTürkiye’de çelik kapı üretiyoruz. Bölgenizde giriş kapısı dağıtımı yaptığınızı gördük.\n\nBu ürünler için hangi test raporlarını ve belgeleri istiyorsunuz? Cevabınıza göre uygun modellerimizi tanıtabilir, elimizdeki belgeleri gönderebiliriz.`,
    held: `Merhaba,\n\nTürkiye’de çelik kapı üretiyoruz. Bölgenizde giriş kapısı dağıtımı yapıyorsunuz. Yangına dayanıklı modellerimiz ürün yelpazenizi tamamlayabilir.\n\nKataloğumuzu ve test raporlarımızı göndermemizi ister misiniz?`,
  },
  langs: [
    {
      code: 'fr',
      name: 'Fransızca',
      subject: 'Portes en acier fabriquées en Turquie',
      safe: `Bonjour,\n\nNous fabriquons des portes en acier en Turquie. Nous avons vu que vous distribuez des portes d’entrée dans votre région.\n\nQuels rapports d’essai et quels documents demandez-vous pour cette gamme de produits ? Selon votre réponse, nous pourrons vous présenter les modèles adaptés et vous transmettre les documents dont nous disposons.`,
      held: `Bonjour,\n\nNous fabriquons des portes en acier en Turquie. Vous distribuez des portes d’entrée dans votre région ; nos modèles coupe-feu pourraient compléter votre gamme.\n\nSouhaitez-vous recevoir notre catalogue et nos rapports d’essai ?`,
    },
    {
      code: 'en',
      name: 'İngilizce',
      subject: 'Steel doors made in Türkiye',
      safe: `Hello,\n\nWe manufacture steel doors in Türkiye. We noticed that you distribute entrance doors in your region.\n\nWhich test reports and documents do you require for these products? Based on your reply, we can present suitable models and send you the documents we have.`,
      held: `Hello,\n\nWe manufacture steel doors in Türkiye. You distribute entrance doors in your region, and our fire-rated models could complement your range.\n\nWould you like us to send our catalogue and test reports?`,
    },
    {
      code: 'de',
      name: 'Almanca',
      subject: 'Stahltüren aus der Türkei',
      safe: `Guten Tag,\n\nwir stellen Stahltüren in der Türkei her. Wir haben gesehen, dass Sie in Ihrer Region Eingangstüren vertreiben.\n\nWelche Prüfberichte und Unterlagen benötigen Sie für diese Produkte? Je nach Ihrer Antwort können wir Ihnen passende Modelle vorstellen und die vorhandenen Unterlagen zusenden.`,
      held: `Guten Tag,\n\nwir stellen Stahltüren in der Türkei her. Sie vertreiben Eingangstüren in Ihrer Region; unsere Brandschutztüren könnten Ihr Sortiment ergänzen.\n\nDürfen wir Ihnen unseren Katalog und unsere Prüfberichte senden?`,
    },
    {
      code: 'es',
      name: 'İspanyolca',
      subject: 'Puertas de acero fabricadas en Turquía',
      safe: `Buenos días:\n\nFabricamos puertas de acero en Turquía. Hemos visto que distribuyen puertas de entrada en su región.\n\n¿Qué informes de ensayo y qué documentos solicitan para estos productos? Según su respuesta, podemos presentarles los modelos adecuados y enviarles los documentos de los que disponemos.`,
      held: `Buenos días:\n\nFabricamos puertas de acero en Turquía. Ustedes distribuyen puertas de entrada en su región y nuestras puertas cortafuegos podrían completar su gama.\n\n¿Desean que les enviemos nuestro catálogo y nuestros informes de ensayo?`,
    },
  ],
};

export const CULTURE_COUNTRIES = [
  {
    name: 'Almanya',
    notes: [
      'Herr ya da Frau ve soyadıyla, resmî “Sie” hitabıyla',
      'Tanıtım e-postası için şirketlerden de önceden izin almak gerekir. Fuarda tanışarak ya da alıcının talebiyle başlanır.',
      'Teknik bilgi ve belgeler ilk yazışmada açıkça yazılır.',
    ],
  },
  {
    name: 'Fransa',
    notes: [
      'Monsieur ya da Madame ile, resmî “vous” hitabıyla',
      'Fransızca yazılır. Öğle molasında, 12.00 ile 14.00 arasında aranmaz.',
      'İlk görüşmede resmî bir dil beklenir.',
    ],
  },
  {
    name: 'Fas',
    notes: [
      'Fransızca, Monsieur ya da Madame ile',
      'Görüşme telefonla ve WhatsApp’tan sürer, yüz yüze ziyaret önemsenir.',
      'Güven zamanla kurulur. Sözlü anlaşma mutlaka yazıya dökülür.',
    ],
  },
  {
    name: 'BAE',
    notes: [
      'İngilizce, Mr. ya da Ms. ile',
      'Önce asıl pazarı sorulur, çünkü alıcı malı başka ülkelere satıyor olabilir.',
      'Ramazan ayında mesai günde iki saat kısalır. Görüşmeler ve terminler buna göre planlanır.',
    ],
  },
];

export interface BuyerRow {
  id: string;
  label: string;
  city: string;
  type: string;
  grade: 'A' | 'B' | 'C' | 'X';
  summary: string;
  nextStep: string;
}

export const FRENCH_BUYERS: BuyerRow[] = [
  {
    id: 'b1',
    label: 'Lyon · Kapı Distribütörü',
    city: 'Lyon',
    type: 'Distribütör',
    grade: 'A',
    summary: 'Giriş kapısını bayilere satıyor, kendi deposu ve lojistiği var.',
    nextStep: 'Katalog ve mevcut test raporunu gönderin',
  },
  {
    id: 'b2',
    label: 'Lille · Yapı Market Tedarikçisi',
    city: 'Lille',
    type: 'Yapı market',
    grade: 'A',
    summary: 'Çelik kapı satıyor, doğrudan ithalatı kendisi yürütüyor.',
    nextStep: 'Satın alma bölümüyle doğrudan görüşün',
  },
  {
    id: 'b3',
    label: 'Nantes · Bölgesel Toptancı',
    city: 'Nantes',
    type: 'Toptancı',
    grade: 'B',
    summary: 'Kapı ve doğrama satıyor; ithalatı kendisi mi yapıyor, doğrulanmalı.',
    nextStep: 'Ürünü kimden tedarik ettiğini sorun',
  },
  {
    id: 'b4',
    label: 'Strazburg · İnşaat Malzemesi İthalatçısı',
    city: 'Strazburg',
    type: 'İthalatçı',
    grade: 'B',
    summary: 'İnşaat malzemesi ithal ediyor, ürün gamında kapı görünüp görünmediği belirsiz.',
    nextStep: 'Kapı grubuyla ilgilenip ilgilenmediğini teyit edin',
  },
  {
    id: 'b5',
    label: 'Paris · Proje Distribütörü',
    city: 'Paris',
    type: 'Distribütör',
    grade: 'B',
    summary: 'Ürün grubu uygun. Web sitesinde doğrudan e-posta adresi bulunmuyor.',
    nextStep: 'Telefonla ilgili satın alma sorumlusuna ulaşın',
  },
  {
    id: 'b6',
    label: 'Toulouse · Montaj Firması',
    city: 'Toulouse',
    type: 'Montaj / Uygulama',
    grade: 'C',
    summary: 'Proje bazlı ayda birkaç kapı alıyor, konteyner hacmine uzak.',
    nextStep: 'Fransa’da yerel bayi oluşunca ona yönlendirin',
  },
  {
    id: 'x1',
    label: 'Rakip Kapı Üreticisi',
    city: '—',
    type: 'Elendi',
    grade: 'X',
    summary: 'Kendi çelik kapısını üretiyor; doğrudan rakip konumunda.',
    nextStep: 'İletişim listesinden çıkarıldı',
  },
  {
    id: 'x2',
    label: 'Mevcut Distribütörünüzün Müşterisi',
    city: '—',
    type: 'Elendi',
    grade: 'X',
    summary: 'Doğrudan yazılırsa mevcut bayinizle kanal çatışması oluşur.',
    nextStep: 'Bayi koruması nedeniyle elendi',
  },
  {
    id: 'x3',
    label: 'Kapanmış Ticari Firma',
    city: '—',
    type: 'Elendi',
    grade: 'X',
    summary: 'Web sitesi kapalı, telefon numarası başka bir işletmeye devredilmiş.',
    nextStep: 'Geçersiz kayıt olarak işaretlendi',
  },
];

export const FOLLOW_UP_TASKS = [
  {
    id: 't1',
    buyer: 'Münih · Proje Tedarikçisi (Almanya)',
    task: 'Gönderilen teklif için aranacak',
    status: '2 gün gecikti',
    late: true,
    lastNote: '18 gün önce 120 adetlik FOB Mersin teklifi iletildi. Henüz geri dönüş alınmadı.',
    suggested: '“Sayın … gönderdiğimiz teklifle ilgili teknik belge veya teslim süresi konusunda ek bilgi gerekiyor mu?”',
  },
  {
    id: 't2',
    buyer: 'Lyon · Kapı Distribütörü (Fransa)',
    task: 'Test raporu gönderilecek',
    status: 'Bugün',
    late: false,
    lastNote: 'İlk mesaja olumlu yanıt verdi; giriş kapısı serisi için test raporu talep etti.',
    suggested: 'Fransızca kapak mesajıyla CE / test raporu dosyası eklenerek onaya hazır bekliyor.',
  },
  {
    id: 't3',
    buyer: 'Kazablanka · Yapı İthalatçısı (Fas)',
    task: 'WhatsApp takip mesajı hazır',
    status: 'Bugün',
    late: false,
    lastNote: 'Telefon görüşmesinde katalog inceleneceği söylendi; 5 iş günü doldu.',
    suggested: 'Fransızca kısa hatırlatma ve örnek fiyat aralığı metni gönderim onayınızı bekliyor.',
  },
];

export interface SampleSummary {
  problem: string;
  found: string;
  action: string;
}

export interface SampleMeta {
  id: string;
  num: string;
  stage: StageName;
  title: string;
  hint: string;
  ext: string;
  fileName: string;
  workId: string;
  inquiryLabel: string;
  summary: SampleSummary;
}

/** Ordered strictly 1-to-1 with WORK_ITEMS chronological export workflow */
export const SAMPLE_TABS: SampleMeta[] = [
  // 1. Hazırlık
  {
    id: 'firma',
    num: '01',
    stage: 'Hazırlık',
    title: 'Firma dosyası',
    hint: 'Kapasite ve ürün hafızası',
    ext: 'docx',
    fileName: 'Firma_dosyasi.docx',
    workId: 'firma',
    inquiryLabel: 'Firma ve ürün bilgilerinin tek dosyada düzenlenmesi',
    summary: {
      problem: 'Farklı teklif ve e-postalarda aynı ürünün ağırlık ve belge bilgileri çelişiyordu.',
      found: '12 modelin teknik verileri toplandı; yangın dayanım belgesi eksiği işaretlendi.',
      action: 'Tüm mesaj ve proformalar onaylanmış bu tek dosyadan besleniyor.',
    },
  },
  {
    id: 'sartlar',
    num: '02',
    stage: 'Hazırlık',
    title: 'İthalat şartları',
    hint: 'Belge ve etiket kontrolü',
    ext: 'pdf',
    fileName: 'Ithalat_sartlari_Fransa.pdf',
    workId: 'sartlar',
    inquiryLabel: 'Hedef ülke ithalat şartları ve belge kontrolü',
    summary: {
      problem: 'Zorunlu ürün belgeleri çoğu zaman alıcı talep ettiğinde fark ediliyordu.',
      found: '12 modelden 9’unun belgeleri hazır; 3 yangına dayanıklı modelde rapor eksik.',
      action: 'İlk temas 9 uygun modelle başlatıldı, eksik belgeli seri beklemeye alındı.',
    },
  },
  {
    id: 'kultur',
    num: '03',
    stage: 'Hazırlık',
    title: 'Ülke notu',
    hint: 'Hitap ve çalışma düzeni',
    ext: 'docx',
    fileName: 'Ulke_notu_Fransa.docx',
    workId: 'kultur',
    inquiryLabel: 'Hedef ülkeye uygun iş kültürü ve yazışma düzeni',
    summary: {
      problem: 'Aynı kalıp mesajın farklı ülkelere gönderilmesi güven ve yanıt oranını düşürüyordu.',
      found: 'Fransa’da resmî hitap, Fransızca yazım ve 12.00–14.00 arama yasağı notlandı.',
      action: 'Tüm ekip arama saatlerini ve ilk mesaj tonunu yerel beklentiye göre ayarladı.',
    },
  },
  // 2. Alıcı ve İlk Temas
  {
    id: 'alici',
    num: '04',
    stage: 'Alıcı ve İlk Temas',
    title: 'Aday alıcı listesi',
    hint: 'Sınıflandırılmış 6 firma + 3 eleme',
    ext: 'xlsx',
    fileName: 'Aday_alici_listesi_Fransa.xlsx',
    workId: 'alici',
    inquiryLabel: 'Hedef ülkede nitelikli ithalatçı ve distribütör araştırması',
    summary: {
      problem: 'Ham rehber listelerinde rakipler, kapanmış firmalar ve alakasız işletmeler karışıyordu.',
      found: '2 öncelikli A adayı ayrıldı; 1 rakip, 1 bayi çakışması ve 1 kapalı firma elendi.',
      action: 'Ekip zamanını yalnızca doğrulanmış ve kanal çakışması olmayan alıcılara ayırdı.',
    },
  },
  {
    id: 'mesaj',
    num: '05',
    stage: 'Alıcı ve İlk Temas',
    title: 'Cevap taslağı',
    hint: 'Çift dilli onaylı e-posta',
    ext: 'e-posta',
    fileName: 'Cevap_taslagi.eml',
    workId: 'mesaj',
    inquiryLabel: 'Yabancı dilde ilk temas ve itiraz cevap taslakları',
    summary: {
      problem: 'Alıcı sorularına yabancı dilde ve doğrulanmamış teknik ifadeyle dönme riski vardı.',
      found: 'Fransızca ve Türkçe yan yana hazırlandı; eksik belge uyarısı otomatik eklendi.',
      action: 'Eksik alan seçilmeden onay verilmez; son karar her zaman ekibinizde kalır.',
    },
  },
  {
    id: 'takip',
    num: '06',
    stage: 'Alıcı ve İlk Temas',
    title: 'Müşteri takibi',
    hint: 'Görüşme ve tarih tablosu',
    ext: 'xlsx',
    fileName: 'Musteri_takibi.xlsx',
    workId: 'takip',
    inquiryLabel: 'Teklif sonrası düzenli müşteri takibi ve hatırlatmalar',
    summary: {
      problem: 'Gönderilen tekliflerin önemli kısmı yoğunluk nedeniyle takip edilemiyordu.',
      found: 'Geciken görüşme, beklenen test raporu ve tarih aşımı tek satırda görünür oldu.',
      action: 'Günlük öncelik sırasına göre her adaya zamanında dönüş yapıldı.',
    },
  },
  // 3. Teklif ve Sipariş
  {
    id: 'teklif',
    num: '07',
    stage: 'Teklif ve Sipariş',
    title: 'Proforma',
    hint: 'Fiyat ve teslim koşulları',
    ext: 'pdf',
    fileName: 'Proforma_fatura.pdf',
    workId: 'teklif',
    inquiryLabel: 'Fiyat karşılaştırması ve çok dilli proforma hazırlığı',
    summary: {
      problem: 'Fiyat teklifleri manuel kopyala-yapıştırla hazırlandığı için tutarsızlık riski vardı.',
      found: 'Navlun ve gümrük avantajıyla toplam maliyet alıcı lehine net biçimde gösterildi.',
      action: 'İki dilli, profesyonel ve hatasız proforma tek tıkla onaya hazırlandı.',
    },
  },
  {
    id: 'siparis',
    num: '08',
    stage: 'Teklif ve Sipariş',
    title: 'Sipariş, cari ve alacak',
    hint: 'Avans, açık alacak, vade',
    ext: 'xlsx',
    fileName: 'Siparis_ve_odeme.xlsx',
    workId: 'siparis',
    inquiryLabel: 'Sipariş revizyonu, müşteri cari hesabı ve açık alacak takibi',
    summary: {
      problem: 'Sipariş adedi değiştiğinde güncel bakiye ve termin tarihleri Excel’de dağılıyordu.',
      found: '412 kapılık siparişte alınan avans ve kalan 33.023 USD tek tabloda birleştirildi.',
      action: 'Yükleme öncesinde bakiye hatırlatma tarihi takvime otomatik işlendi.',
    },
  },
  // 4. Sevkiyat ve Yönetim
  {
    id: 'belgeler',
    num: '09',
    stage: 'Sevkiyat ve Yönetim',
    title: 'Belge seti ve L/C kontrolü',
    hint: 'Tasnif, çapraz kontrol ve L/C',
    ext: 'pdf',
    fileName: 'Belge_seti_ve_LC_kontrolu.pdf',
    workId: 'belgeler',
    inquiryLabel: 'İhracat belge seti hazırlığı ve akreditif (L/C) kontrolü',
    summary: {
      problem: 'Evrak hatası gemi kaçırmaya, ardiye/demuraj masrafına ve banka akreditif rezervine yol açıyordu.',
      found: 'Sipariş verisi ile belge seti satır satır eşleştirildi; L/C maddeleri kontrol listesine döküldü.',
      action: 'Olası yükleme gecikmesi, liman masrafı ve ödeme reddi sevkiyat öncesi önlendi.',
    },
  },
  {
    id: 'rapor',
    num: '10',
    stage: 'Sevkiyat ve Yönetim',
    title: 'Aylık rapor',
    hint: 'Tek sayfa yönetici özeti',
    ext: 'pdf',
    fileName: 'Aylik_rapor.pdf',
    workId: 'rapor',
    inquiryLabel: 'Aylık ihracat gelişimi ve yönetici raporlaması',
    summary: {
      problem: 'Yönetim “Bu ay kaç alıcıya ulaşıldı, sonuç ne?” sorusuna hızlı yanıt alamıyordu.',
      found: '80 doğrulanan, 76 ulaşılan, 3 ilgilenen alıcı ve bekleyen işler özetlendi.',
      action: 'Karar verici tek sayfada sıradaki öncelikli 3 ticari hamleyi gördü.',
    },
  },
];

export const ANALYSIS_DATA = {
  periodText: 'Satış kayıtları, 2023–2026',
  asOfText: '24 Aralık 2026',
  years: [
    { year: '2023', total: 1502850, main: 181812, other: 1321038 },
    { year: '2024', total: 1623054, main: 968873, other: 654181 },
    { year: '2025', total: 2088537, main: 1263690, other: 824847 },
    { year: '2026*', total: 1728044, main: 660337, other: 1067707 },
  ],
  countries: [
    { code: 'RO', name: 'Romanya', usd2025: 1263690, usd2026: 660337, left: 54.03, top: 27.59, side: 'right' as const, short: '660 bin', note: 'Dört müşteriye fatura kesilmedi, diğer müşterilere satış arttı.' },
    { code: 'DZ', name: 'Cezayir', usd2025: 297460, usd2026: 289890, left: 22.58, top: 76.72, side: 'right' as const, short: '290 bin' },
    { code: 'IQ', name: 'Irak', usd2025: 9842, usd2026: 184426, left: 81.99, top: 64.22, side: 'right' as const, short: '184 bin', note: '2026 satışının 168.945 USD’si tek alıcıdan.' },
    { code: 'PL', name: 'Polonya', usd2025: 0, usd2026: 103256, left: 45.16, top: 12.07, side: 'right' as const, short: '103 bin', note: 'Tek alıcı. 2025’te satış yoktu.' },
    { code: 'GE', name: 'Gürcistan', usd2025: 32081, usd2026: 49548, left: 79.57, top: 38.79, side: 'above' as const, short: '50 bin' },
    { code: 'GR', name: 'Yunanistan', usd2025: 23331, usd2026: 42841, left: 50.54, top: 46.12, side: 'left' as const, short: '43 bin' },
    { code: 'RS', name: 'Sırbistan', usd2025: 64027, usd2026: 28342, left: 48.12, top: 33.62, side: 'left' as const, short: '28 bin' },
    { code: 'JO', name: 'Ürdün', usd2025: 206, usd2026: 26240, left: 72.04, top: 70.69, side: 'left' as const, short: '26 bin' },
    { code: 'TN', name: 'Tunus', usd2025: 0, usd2026: 8702, left: 33.6, top: 60.34, side: 'right' as const, short: '9 bin' },
  ],
  noCountry2026: 334462,
  stoppedBuyers: [
    { id: 'Alıcı A', usd2025: 612461 },
    { id: 'Alıcı B', usd2025: 172350 },
    { id: 'Alıcı C', usd2025: 123549 },
    { id: 'Alıcı D', usd2025: 56419 },
  ],
  stoppedAfter2023: [
    { name: 'Mısır', usd: 116755 },
    { name: 'Umman', usd: 107250 },
    { name: 'Macaristan', usd: 61172 },
  ],
  products: [
    { id: 'Mutfak robotu', units2025: 2512, units2026: 4074, usd2025: 119202, usd2026: 207979, diff: 88777 },
    { id: 'Su ısıtıcı', units2025: 23288, units2026: 6272, usd2025: 247799, usd2026: 72057, diff: -175742 },
    { id: 'Kahve makinesi', units2025: 0, units2026: 898, usd2025: 0, usd2026: 81028, diff: 81028 },
    { id: 'Blender seti', units2025: 5236, units2026: 3191, usd2025: 217397, usd2026: 132674, diff: -84723 },
  ],
  productGroups: [
    { id: 'Mutfak robotları', usd2025: 458617, usd2026: 666105, usdChange: '+45%', unitChange: '+38%' },
    { id: 'Blender ve kahve makineleri', usd2025: 1106326, usd2026: 647388, usdChange: '−41%', unitChange: '' },
  ],
  openOrders: {
    orders: 12,
    pastDue: 6,
    units: 14617,
    usd: 311467,
    due: '14 Aralık',
    opened: '21 Aralık',
  },
};

export const AUDIENCE_ROLES = [
  {
    title: 'Firma sahibi',
    sampleLabel: '412 kapı örneğinde ne görür?',
    sampleView: 'Kalan 33.023 USD bakiye ve 29 Ocak yükleme tarihi.',
    items: [
      'İhracat faaliyetlerini tek noktadan izler',
      'Müşteri ve teklif geçmişini görür',
      'Ekibin bekleyen işlerini takip eder',
    ],
  },
  {
    title: 'Dış ticaret müdürü',
    sampleLabel: '412 kapı örneğinde ne görür?',
    sampleView: 'Menşe belgesinde eksik L/C numarası ve gecikme riski.',
    items: [
      'Müşteri ve satış süreçlerini yönetir',
      'Teklif ve takip performansını izler',
      'Geciken ve bekleyen işleri görür',
    ],
  },
  {
    title: 'İhracat çalışanı',
    sampleLabel: '412 kapı örneğinde ne görür?',
    sampleView: 'Bugün aranacak kişi, hazır revizyon ve gönderim onayı.',
    items: [
      'Müşteri araştırmasına daha fazla zaman ayırır',
      'Eski yazışmalara kolayca ulaşır',
      'Takip tarihlerini kaçırmaz',
      'Teklif ve belge hazırlığında destek alır',
    ],
  },
];

export const SETUP_STEPS = [
  'Firma ve ürün bilgileriniz alınır',
  'Hedef ülkeler ve müşteri profili belirlenir',
  'Mevcut müşteri ve satış kayıtları incelenir',
  'Öncelikli iş süreçleri seçilir',
  'Sistem çalışma ortamınıza kurulur ve firmanıza göre ayarlanır',
  'Ekibinize kullanım eğitimi verilir',
  'İlk çalışmalar birlikte değerlendirilir',
];

export const FEE_POINTS = [
  'İsterseniz tek pazarlık pilotla, isterseniz tam kurulumla başlayabilirsiniz',
  'Altyapı olarak 10 işlevin tamamı kurulabilir; sistemde ülke sınırı yoktur',
  'Aylık hizmette destek kapsamı, yeni pazar uyarlamaları ve iyileştirmeler teklifte netleştirilir',
  'Tüm ücretler ve gizlilik (NDA) şartları yazılı teklifte netleştirilir',
];

export const FAQ_ITEMS = [
  {
    q: 'Hazır bir program mı satın alıyorum?',
    a: 'Hayır. ExPorta, firmanızın ihtiyaçlarına göre yapılandırılan bir sistem ve hizmet modelidir.',
  },
  {
    q: 'Satış garantisi veriyor musunuz?',
    a: 'Hayır. Satış; ürün, fiyat, kalite, belge ve pazar koşullarına bağlıdır. Bizim amacımız doğru alıcıyı bulmanıza, onu düzenli ve sabırla takip ederek fırsatı siparişe dönüştürmenize ve ihracatınızı kalıcı biçimde büyütmenize katkıda bulunmak.',
  },
  {
    q: 'Çalışanlarımın yerini alacak mı?',
    a: 'Hayır. Araştırma ve hazırlık işlerini kolaylaştırır; müşteri görüşmesini ve kararları ekibiniz yürütür.',
  },
  {
    q: 'Haberim olmadan mesaj gönderilir mi?',
    a: 'Hayır. Gönderim öncesinde kullanıcı onayı gerekir.',
  },
  {
    q: 'Geçmiş satış kaydım yoksa başlayabilir miyim?',
    a: 'Evet. Yeni müşteri ve pazar araştırmasıyla başlanabilir.',
  },
  {
    q: 'Yapay zekâ yanlış bilgi üretirse ne olur?',
    a: 'Çıktılar kontrol edilir. Eksik veya doğrulanmamış bilgiler kesin bilgi gibi sunulmaz.',
  },
  {
    q: 'Verilerim başka firmalarla paylaşılır mı?',
    a: 'Firma verileri ayrı tutulur. Dış kaynaklara gönderilen arama bilgilerinin kapsamı ve yapay zekâ hizmetinin veri politikası açıkça anlatılır.',
  },
  {
    q: 'Mevcut muhasebe programımı bırakmam gerekir mi?',
    a: 'Hayır. Mevcut sistemlerin yanında çalışacak şekilde planlanır. Entegrasyon ihtiyacı ayrıca değerlendirilir.',
  },
  {
    q: 'Sertifikam eksikse ne olur?',
    a: 'Eksiklikler tespit edilir ve uygun pazar veya ürün seçimi değerlendirilir.',
  },
  {
    q: 'Örnek satış analizi ExPorta ile mi hazırlandı?',
    a: 'Evet. ExPorta bir programın değil, kurduğumuz sistemin adıdır. Bu analizi de aynı sistemle, bir ihracatçının geçmiş satış kayıtlarından hazırladık. Firma tanınmasın diye isim, ülke, ürün, tutar ve adetler değiştirildi. Analiz, satışın hangi ülkelere dağıldığını, kaç müşteriye bağlı olduğunu ve önce kimin aranacağını gösterir.',
  },
];

export const formatTR = (n: number) => new Intl.NumberFormat('tr-TR').format(n);
export const formatDiffTR = (n: number) => `${n < 0 ? '−' : '+'}${formatTR(Math.abs(n))}`;
