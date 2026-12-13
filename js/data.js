/* ============================================================
   Dirençli Şehirler Platformu — İçerik ve Yöntem Verisi
   Tehlike ve dirençlilik ayrı kavramlardır. Tüm puanlar göstergedir.
   ============================================================ */

window.HAZARD_META = {
  deprem:   { name: "Deprem", short: "Deprem", icon: "quake", color: "#D64545", soft: "#FCECEC",
              desc: "Fay hareketleriyle oluşan sarsıntı; yapı stoğu ve zemin koşulları belirleyici." },
  sel:      { name: "Sel ve Taşkın", short: "Sel", icon: "flood", color: "#2E7FB8", soft: "#EAF3FA",
              desc: "Yoğun yağış ve taşkın sularının yerleşim alanlarına yayılması." },
  heyelan:  { name: "Heyelan", short: "Heyelan", icon: "landslide", color: "#A9762F", soft: "#F8F1E6",
              desc: "Doygun zeminin eğim boyunca hareketi; yağış ve arazi kullanımı etkili." },
  yangin:   { name: "Orman Yangını", short: "Yangın", icon: "fire", color: "#E2671C", soft: "#FDF0E7",
              desc: "Sıcak, kuru ve rüzgârlı koşullarda yayılan kırsal ve orman yangınları." },
  kuraklik: { name: "Kuraklık", short: "Kuraklık", icon: "drought", color: "#B9921F", soft: "#FBF5E2",
              desc: "Uzun süreli su açığı; içme suyu, tarım ve enerji güvenliğini etkiler." },
  firtina:  { name: "Fırtına ve Aşırı Hava", short: "Fırtına", icon: "storm", color: "#5B7286", soft: "#EEF2F5",
              desc: "Şiddetli rüzgâr, dolu, yıldırım ve ani hava olayları." }
};

window.RES_META = {
  infra:        { name: "Fiziksel altyapı", icon: "layers", weight: 22,
                  desc: "Su, elektrik, kanalizasyon ve yağmur suyu sistemlerinin dayanıklılığı" },
  building:     { name: "Yapı güvenliği", icon: "building", weight: 20,
                  desc: "Bina stoğunun deprem ve iklim yüklerine karşı güvenliği" },
  health:       { name: "Sağlık ve acil müdahale", icon: "health", weight: 16,
                  desc: "Hastane kapasitesi, itfaiye, arama-kurtarma ve acil müdahale" },
  transport:    { name: "Ulaşım ve erişilebilirlik", icon: "route", weight: 14,
                  desc: "Kritik yolların, köprülerin ve tahliye koridorlarının sürekliliği" },
  environment:  { name: "Çevresel dayanıklılık", icon: "leaf", weight: 12,
                  desc: "Yeşil altyapı, su havzaları ve ekosistem koruması" },
  governance:   { name: "Kurumsal hazırlık", icon: "shield", weight: 9,
                  desc: "Afet planları, tatbikat, koordinasyon ve veri yönetimi" },
  awareness:    { name: "Toplumsal bilinç", icon: "users", weight: 7,
                  desc: "Hane halkı hazırlığı, gönüllülük ve afet eğitimi" }
};

window.INDICATOR_META = {
  assembly:        { name: "Toplanma alanı yeterliliği", icon: "pin" },
  utilities:       { name: "Su ve elektrik dayanıklılığı", icon: "bolt" },
  communication:   { name: "Haberleşme sürekliliği", icon: "signal" },
  emergencyAccess: { name: "Acil hizmetlere erişim", icon: "ambulance" }
};

window.REGIONS = [
  { name: "Marmara", note: "Nüfus ve sanayi yoğun; deprem, sel ve fırtına etkileşimli." },
  { name: "Ege", note: "Aktif grabenler; deprem, orman yangını ve kuraklık." },
  { name: "Akdeniz", note: "Kıyı ovaları ve kurak yazlar; sel, yangın, kuraklık." },
  { name: "İç Anadolu", note: "Kapalı havzalar; kuraklık ve su baskısı." },
  { name: "Karadeniz", note: "Dik yamaç ve yoğun yağış; sel, taşkın, heyelan." },
  { name: "Doğu Anadolu", note: "Aktif faylar ve yüksek rakım; deprem, heyelan." },
  { name: "Güneydoğu Anadolu", note: "Sıcak-kurak iklim; kuraklık ve deprem." }
];

window.SCORE_METHOD = {
  formula: "Dirençlilik Puanı = Σ (Kategori puanı × Ağırlık)",
  grades: [
    { label: "Güçlü", min: 75, color: "#0E8F86", desc: "Kapasite yüksek; yine de tehlike profili ayrı değerlendirilmelidir." },
    { label: "İyi", min: 60, color: "#17A398", desc: "Temel kapasiteler büyük ölçüde mevcut, iyileştirme alanları var." },
    { label: "Orta", min: 45, color: "#D9A21B", desc: "Kritik boşluklar bulunuyor; öncelikli yatırım gerekli." },
    { label: "Geliştirilmeli", min: 0, color: "#C94B4B", desc: "Kapasite sınırlı; kapsamlı risk azaltma programı gerekir." }
  ],
  hazardGrades: [
    { label: "Düşük", min: 0, max: 24, color: "#17A398" },
    { label: "Orta", min: 25, max: 49, color: "#E0B22E" },
    { label: "Yüksek", min: 50, max: 74, color: "#E2812F" },
    { label: "Kritik", min: 75, max: 100, color: "#CF4A4A" }
  ]
};

window.HAZARDS = [
  {
    id: "deprem", name: "Deprem", icon: "quake", color: "#D64545",
    tagline: "Türkiye'nin en yaygın ve yıkıcı doğa olayı",
    definition: "Yer kabuğundaki kayaçların birikmiş enerjiyi ani olarak boşaltmasıyla oluşan sismik dalgaların yeryüzünde yarattığı sarsıntıdır. Büyüklük (magnitüd) açığa çıkan enerjiyi, şiddet ise bir noktadaki etkiyi tanımlar.",
    how: "Levha sınırlarındaki gerilme, fay yüzeylerinde sürtünmeyi aştığında kırılma meydana gelir ve enerji dalgalar hâlinde yayılır. Türkiye, Arap, Avrasya ve Anadolu levhalarının etkileşim alanında yer aldığı için faylanma hareketi yoğundur. Artçı sarsıntılar ana şoktan sonra günler, aylar boyunca sürebilir.",
    where: "Aktif fay hatları, genç tortul havzalar, alüvyal zeminler ve yer altı su seviyesi yüksek alanlar sarsıntıyı büyütür. Zemin koşulları, aynı büyüklükteki bir depremin ilçe ölçeğinde bile farklı hasar üretmesine yol açar.",
    regions: [
      "Kuzey Anadolu Fayı: Saros – İzmit – Bolu – Tosya – Erzincan hattı",
      "Doğu Anadolu Fayı: Hatay – Kahramanmaraş – Malatya – Elazığ – Bingöl",
      "Ege grabenleri: İzmir, Manisa, Aydın, Denizli",
      "Van ve çevresindeki aktif bindirme ve doğrultu atımlı faylar"
    ],
    impacts: ["Bina ve kritik altyapı hasarı", "Ulaşım, su, elektrik ve iletişim kesintileri", "Yangın, barınma ve salgın riskleri", "Uzun süreli ekonomik ve toplumsal kayıplar"],
    measures: ["Zemin etüdüne dayalı planlama ve etkin yapı denetimi", "Güvenli olmayan yapı stoğunun dönüştürülmesi", "Erken uyarı, acil müdahale ve arama-kurtarma kapasitesi", "Toplanma alanları ve tahliye koridorlarının güvenceye alınması", "Düzenli tatbikat ve toplumsal bilinç"],
    before: ["Oturduğunuz binanın yapı güvenliğini ve zemin bilgisini öğrenin.", "Aile afet planını ve buluşma noktasını belirleyin.", "Acil durum çantasını hazırlayın; ilaç ve belgeleri kopyalayın.", "Devrilebilecek mobilya ve beyaz eşyaları duvara sabitleyin.", "En yakın toplanma alanını ve tahliye yolunu öğrenin.", "Bina yönetimiyle ortak tahliye ve kontrol planı yapın."],
    during: ["Çök–kapan–tutun: sağlam bir masa yanında başınızı ve boynunuzu koruyun.", "Sarsıntı sürerken merdiven ve asansör kullanmayın.", "Dışarıdaysanız binalardan, direklerden ve camlardan uzaklaşın.", "Araçtaysanız güvenli bir yerde durun; köprü ve alt geçitlerden kaçının.", "Sarsıntı bitmeden hareket etmeyin; artçı sarsıntılara hazır olun.", "Kıyıdaysanız yüksek yerlere yönelin; tsunami riskini göz ardı etmeyin."],
    after: ["Gaz kokusu varsa vanayı kapatın; elektrik düğmelerini kullanmayın.", "Hasarlı binaya girmeyin; yapı kontrolünden geçmiş alanlara dönün.", "Resmî kanalları ve AFAD duyurularını takip edin, söylenti yaymayın.", "Toplanma alanına gidin ve yakınlarınıza durumunuzu bildirin.", "Acil yardım hatlarını yalnızca gerçek ihtiyaç için arayın.", "Acil ekiplere ve tahliye araçlarına yol açık tutun."],
    sources: ["AFAD", "Kandilli Rasathanesi ve DAE", "MTA", "UNDRR"]
  },
  {
    id: "sel", name: "Sel ve Taşkın", icon: "flood", color: "#2E7FB8",
    tagline: "Dere yatakları ve kentleşmeyle büyüyen risk",
    definition: "Dere, nehir ve kanalların taşması ya da ani yağışın yüzeyde birikmesiyle suyun yerleşim alanlarına, tarım arazilerine ve altyapıya yayılmasıdır. Ani seller (flaş taşkın) dakikalar içinde oluşabilir.",
    how: "Kısa sürede düşen yoğun yağış, kar erimesi, dere ve baraj kapasitesinin aşılması ile kentsel yüzeylerin geçirimsiz hâle gelmesi selleri tetikler. İklim değişikliği, yağışların daha kısa sürede ve daha şiddetli düşmesine yol açarak bu riski artırabilir.",
    where: "Dik yamaçlı vadiler, kıyı ovaları, dere yataklarına kurulu kentsel alanlar, yetersiz yağmur suyu altyapısı ve dolgu alanları riski büyütür. Şehir içi su birikmeleri, kanal kapasitesi ve katı atık tıkanıklıklarıyla ilişkilidir.",
    regions: ["Doğu Karadeniz: Rize, Trabzon, Giresun, Artvin vadileri", "Batı ve Orta Karadeniz dere havzaları", "Akdeniz kıyı ovaları: Adana, Mersin, Antalya", "Marmara'da hızla yapılaşan dere havzaları"],
    impacts: ["Can kaybı ve yaralanma, suda sürüklenme", "Konut, iş yeri ve tarım zararı", "İçme suyu kirliliği ve salgın riski", "Yol, köprü ve enerji altyapısının kesilmesi"],
    measures: ["Dere yataklarının yerleşime açılmaması ve ıslahı", "Ayrık yağmur suyu sistemleri ve geçirgen yüzeyler", "Yeşil altyapı, yağmur bahçeleri ve su tutma havzaları", "Hidrometeorolojik erken uyarı ve tahliye planları", "Yapılaşma kontrolü ve risk haritalarının güncel tutulması"],
    before: ["Bulunduğunuz bölgenin sel risk haritasını ve tahliye yollarını öğrenin.", "Dere, kanal ve mazgal çevresindeki atıkları temiz tutun.", "Bodrum ve garajda acil durum malzemesi bulundurmayın.", "Acil çantayı yüksek bir yerde hazır tutun.", "Elektrik tesisatı ve ısıtma sisteminin güvenliğini kontrol ettirin.", "Meteoroloji uyarılarını ve resmî duyuruları düzenli takip edin."],
    during: ["Yüksek katlara çıkın; bodrum ve zemin kattan uzaklaşın.", "Araçla su birikintisine girmeyin; 30 cm su aracı sürükleyebilir.", "Yaya olarak akıntıya girmeyin; görünmeyen çukurlar tehlikelidir.", "Elektrik direkleri ve trafoların yakınından uzaklaşın.", "Yetkililerin tahliye talimatlarına derhal uyun."],
    after: ["Suyla temas eden gıdaları tüketmeyin; ambalajları dezenfekte edin.", "Kuyu suyunu kontrol ettirin; şüphede kaynatın.", "Hasarlı yol ve köprüleri kullanmayın.", "Su çekilmeden bodruma girmeyin; gaz ve elektrik kontrolü yaptırın.", "Hasar tespiti için fotoğraflayın ve sigorta sürecini başlatın."],
    sources: ["AFAD", "DSİ", "Meteoroloji Genel Müdürlüğü", "Copernicus"]
  },
  {
    id: "heyelan", name: "Heyelan", icon: "landslide", color: "#A9762F",
    tagline: "Doygun yamaçların sessiz hareketi",
    definition: "Yamaçtaki toprak, kaya ve molozun yer çekimi etkisiyle aşağıya doğru hareket etmesidir. Kayma, akma ve düşme biçiminde görülebilir; bazen saatler öncesinden belirti verir.",
    how: "Yoğun yağışla doygunlaşan zemin, dik eğim, elverişsiz jeolojik yapı, bitki örtüsü kaybı ve yol/kazı çalışmaları heyelanı tetikler. Depremler de yamaç dengesini bozarak gecikmeli heyelanlara yol açabilir.",
    where: "Dik ve killi/marnlı yamaçlar, dere yamaçları, ormansızlaşmış alanlar ve denge bozucu kazılar. Karadeniz'in nemli yamaçları ile Doğu Anadolu'nun eğimli vadileri öne çıkar.",
    regions: ["Doğu Karadeniz: Rize, Trabzon, Giresun, Artvin", "Batı Karadeniz: Bartın, Kastamonu, Zonguldak", "Doğu Anadolu: Erzurum, Bingöl, Tunceli çevresi", "Deprem sonrası hasar görmüş yamaçlar"],
    impacts: ["Yol ve ulaşım ağının kapanması", "Konut ve tarım alanlarının zarar görmesi", "Akarsu yataklarının tıkanması ve baraj riskleri", "İzole kalan yerleşimlerde acil erişim sorunu"],
    measures: ["Eğimli alanlarda yerleşim ve kazı kontrolü", "Yüzey suyu drenajı ve istinat yapıları", "Ağaçlandırma ve bitki örtüsünün korunması", "Heyelan duyarlılık haritaları ve izleme", "Riskli yamaçlarda erken uyarı ve tahliye"],
    before: ["Yamaçta çatlak, eğilmiş ağaç, çamurlu su gibi belirtilere dikkat edin.", "Drenaj kanallarını açık tutun; suyu yamaç yüzeyinden uzaklaştırın.", "Eğimli arazide izinsiz kazı ve dolgu yapmayın.", "Yerel yönetimin heyelan risk haritasını inceleyin.", "Yağışlı dönemlerde yamaç altındaki yerleşimlerde tetikte olun.", "Tahliye planını ve alternatif yolu önceden belirleyin."],
    during: ["Hareket belirtisi varsa derhal yüksek ve sağlam zemine çıkın.", "Vadi tabanı ve dere yatağından uzaklaşın.", "Yamaç altındaki binalara girmeyin.", "Araçla heyelan bölgesinden geçmeye çalışmayın.", "Yetkililere konumu ve belirtileri bildirin."],
    after: ["İkinci bir kayma riski için alanı terk edin.", "Hasarlı yamaç ve binalara yaklaşmayın.", "Gaz, elektrik ve su hatlarında kaçak kontrolü yaptırın.", "Yol açma çalışmalarına izinsiz müdahale etmeyin.", "Resmî hasar tespiti ve jeolojik inceleme talep edin."],
    sources: ["AFAD", "MTA", "DSİ"]
  },
  {
    id: "yangin", name: "Orman Yangını", icon: "fire", color: "#E2671C",
    tagline: "Sıcak, kuru ve rüzgârlı havada hızla yayılır",
    definition: "Orman, makilik ve kırsal alanlarda kontrolsüz biçimde yayılan, ekosistemi ve yerleşimleri tehdit eden yangındır. Yerleşim-orman arayüzündeki yangınlar doğrudan can ve mal güvenliği sorunudur.",
    how: "Yüksek sıcaklık, düşük nem, kuvvetli rüzgâr ve kuraklık yanıcı maddeyi kurutur. Tutuşma kaynağı çoğu zaman insan kaynaklıdır: ihmal, tarımsal ateş, enerji hattı arızası veya kasıt. Rüzgâr yönü ve arazi eğimi yayılım hızını belirler.",
    where: "Akdeniz ve Ege kuşağındaki kızılçam ormanları, rüzgâr koridorları, turizm ve yerleşim baskısı altındaki kıyılar. Kuraklık arttıkça iç bölgelerde de risk yükselir.",
    regions: ["Muğla, Antalya, Mersin, Adana (Akdeniz kuşağı)", "İzmir, Aydın, Manisa, Denizli (Ege)", "Çanakkale ve Balıkesir ormanları", "Güneydoğu'da step ve anız yangınları"],
    impacts: ["Orman ve biyolojik çeşitlilik kaybı", "Yerleşim, tarım ve turizm zararı", "Hava kalitesi ve halk sağlığı sorunları", "Su havzaları ve toprak erozyonu"],
    measures: ["Yerleşim çevresinde yakıt azaltma ve yangın koridorları", "Enerji hatları ve yol kenarlarının bakımı", "Erken tespit, havadan müdahale ve gönüllü ekipler", "Yanıcı yapı malzemelerinden kaçınma", "Anız yakma ve açık ateş yasağına uyum"],
    before: ["Ev çevresindeki kuru ot, dal ve yanıcı atıkları temizleyin.", "Çatı ve oluklarda biriken yaprak kalıntılarını giderin.", "Yangına dayanıklı malzeme ve kapalı saçak tercih edin.", "Tahliye yolunu ve buluşma noktasını ailece belirleyin.", "Acil çantada su, maske, ilaç ve belge bulundurun.", "Yerel yangın risk haritasını ve uyarıları takip edin."],
    during: ["112'yi arayın; konum ve yangının yönünü net bildirin.", "Yetkililerin tahliye talimatına vakit kaybetmeden uyun.", "Rüzgâr yönünü izleyin; yangına doğru değil, yandan/yüksekten uzaklaşın.", "Duman altında eğilerek ve ıslak bezle solunum yapın.", "Araçla kaçış yolu kapalıysa güvenli açık alana sığının.", "Kapı ve pencereleri kapatın; klimaları durdurun."],
    after: ["Sıcak noktalar için yetkililerin kontrolünü bekleyin.", "Yanan alana izinsiz girmeyin; çökme ve duman riski vardır.", "Kül ve duman nedeniyle maske kullanın, su kaynaklarını koruyun.", "Hasar tespiti için fotoğraf çekin, sigorta sürecini başlatın.", "Erozyon ve sel riskine karşı yamaçları izleyin."],
    sources: ["Orman Genel Müdürlüğü", "AFAD", "Meteoroloji Genel Müdürlüğü", "Copernicus"]
  },
  {
    id: "kuraklik", name: "Kuraklık", icon: "drought", color: "#B9921F",
    tagline: "Yavaş gelişen, uzun süren su krizi",
    definition: "Uzun süreli yağış azlığı nedeniyle su arzının talebi karşılayamaması durumudur. Meteorolojik, tarımsal ve hidrolojik kuraklık birbirini izler; kentsel su güvenliğini doğrudan etkiler.",
    how: "Yağış rejimindeki değişim, yüksek buharlaşma, aşırı yer altı suyu çekimi, kirlilik ve verimsiz sulama su açığını büyütür. Kuraklık; sıcak hava dalgaları ve orman yangını riskiyle birleşerek bileşik etki yaratır.",
    where: "Kapalı havzalar, step ikliminin egemen olduğu iç bölgeler ve yoğun tarımsal sulama yapılan ovalar. Kentsel su havzalarındaki kayıp-kaçak oranları da kritik belirleyicidir.",
    regions: ["Konya Kapalı Havzası", "Güneydoğu Anadolu: Şanlıurfa, Mardin, Diyarbakır", "İç Anadolu: Ankara, Kırşehir, Yozgat, Karaman", "Ege'nin iç kesimleri: Afyonkarahisar, Uşak, Denizli"],
    impacts: ["İçme suyu kısıtları ve su kesintileri", "Tarımsal verim kaybı ve gıda fiyatları", "Hidroelektrik üretiminde düşüş", "Ekosistem bozulması ve göç eğilimi"],
    measures: ["Su kayıp-kaçak yönetimi ve sayaç denetimi", "Damla sulama ve ürün deseni planlaması", "Yağmur suyu hasadı ve atık su geri kazanımı", "Kuraklık erken uyarı ve kısıtlama planları", "Yer altı suyu çekiminin denetlenmesi"],
    before: ["Su faturalarını ve tüketim alışkanlıklarınızı gözden geçirin.", "Damlayan musluk ve kaçakları onarın; düşük akışlı armatür kullanın.", "Bahçede su ihtiyacı düşük bitkiler tercih edin.", "Yağmur suyunu saksı ve bahçe için toplayın.", "Yerel su kısıtlarını ve kuraklık uyarılarını takip edin.", "Acil durumda kullanmak için güvenli su depolayın."],
    during: ["Resmî su kısıtlamalarına uyun; bahçe ve araç yıkamayı erteleyin.", "Duş süresini kısaltın, bulaşık ve çamaşırı tam dolulukta çalıştırın.", "Su kesintisi öncesi temiz kaplarda su depolayın.", "Tarımsal sulamayı sabah/akşam serinliğine kaydırın.", "Su kalitesiyle ilgili resmî duyuruları takip edin."],
    after: ["Su deposu ve tesisatı temiz tutun, kontaminasyonu önleyin.", "Kuraklık sonrası su kaynaklarının toparlanmasını izleyin.", "Bahçede malç ve gölgelendirme ile su tutun.", "Uzun vadeli su verimliliği yatırımlarını planlayın."],
    sources: ["DSİ", "Meteoroloji Genel Müdürlüğü", "TÜİK", "UNDRR", "Dünya Bankası"]
  },
  {
    id: "firtina", name: "Fırtına ve Aşırı Hava", icon: "storm", color: "#5B7286",
    tagline: "Kısa sürede geniş alanı etkileyen hava olayları",
    definition: "Şiddetli rüzgâr, fırtına, dolu, yıldırım, hortum ve ani taşkınlarla seyreden meteorolojik olaylardır. Etkisi kısa sürede geniş alanda hissedilir.",
    how: "Basınç farkları, cephe sistemleri ve deniz üzerinde nem toplanması güçlü hava hareketlerini tetikler. İklim değişikliğiyle birlikte bazı bölgelerde aşırı yağış ve rüzgâr olaylarının yoğunluğunun artabileceği değerlendirilmektedir.",
    where: "Kıyı bölgeleri, Marmara ve Karadeniz, yüksek platolar; kentsel altyapı, çatılar, ağaçlar ve deniz ulaşımı risk altındadır. Ani dolu yağışı tarımı ve araçları etkiler.",
    regions: ["Marmara ve Boğazlar", "Karadeniz kıyıları", "Ege kıyıları", "Yüksek platolarda kar, tipi ve dolu"],
    impacts: ["Çatı, cephe ve enerji hatlarında hasar", "Ağaç devrilmesi ve ulaşım kesintisi", "Deniz ve hava ulaşımında aksama", "Dolu nedeniyle tarımsal kayıp"],
    measures: ["Meteorolojik erken uyarı ve kesinti planları", "Kentsel altyapıda rüzgâr/dolu dayanımı", "Ağaç bakımı ve direk güçlendirme", "Denizcilik ve havacılıkta operasyonel tedbirler", "Kırsal alanda dolu ağları ve sigorta"],
    before: ["Meteoroloji uyarılarını takip edin; turuncu/kırmızı uyarılarda planınızı gözden geçirin.", "Balkon ve bahçedeki gevşek eşyaları sabitleyin.", "Ağaç dallarını budatın; çatı kaplamalarını kontrol ettirin.", "Acil çantada el feneri, pilli radyo ve şarj bulundurun.", "Ulaşım planınızı hava koşullarına göre esnetin.", "Kıyıda iseniz tekne ve iskele güvenliğini sağlayın."],
    during: ["Bina içinde kalın; pencere ve camlardan uzak durun.", "Ağaç, direk, iskele ve tabelalardan uzaklaşın.", "Araçla sele girmeyin; köprü ve alt geçitlerden kaçının.", "Yıldırım riski varsa açık alanda yüksek nesnelerden uzaklaşın.", "Yetkililerin ulaşım ve tahliye talimatlarına uyun."],
    after: ["Kopmuş elektrik hatlarına yaklaşmayın; yetkililere bildirin.", "Hasarlı çatı ve balkonlara dikkat edin.", "Devrilen ağaç ve molozları güvenli biçimde temizletin.", "Hasarı fotoğraflayın ve sigorta sürecini başlatın."],
    sources: ["Meteoroloji Genel Müdürlüğü", "AFAD", "Copernicus"]
  }
];

window.GUIDE = [
  {
    id: "afet-cantasi", name: "Afet ve Acil Durum Çantası", icon: "bag",
    summary: "İlk 72 saat için temel ihtiyaçları hazır tutun.",
    intro: "Afet sonrası ilk saatlerde yardım ekipleri her noktaya aynı anda ulaşamayabilir. Bu nedenle her hanenin en az 72 saat yetecek temel malzemeyi içeren bir çantası olmalıdır. Çantayı kolay ulaşılabilir, kuru ve serin bir yerde saklayın; altı ayda bir son kullanma tarihlerini kontrol edin.",
    items: [
      "En az 3 günlük içme suyu (kişi başı ~3 litre/gün)",
      "Bozulmayan gıda, konserve, kuru meyve ve kuruyemiş",
      "El feneri, yedek pil ve pilli radyo",
      "İlk yardım çantası ve düzenli kullanılan ilaçlar",
      "Kimlik, tapu, sigorta ve sağlık belgelerinin kopyaları",
      "Nakit para, şarj aleti ve taşınabilir güç kaynağı",
      "Çok amaçlı çakı, düdük, maske ve eldiven",
      "Kişiye özel hijyen malzemeleri ve ıslak mendil",
      "Battaniye veya termal örtü, sağlam ayakkabı",
      "Bebek, yaşlı ve evcil hayvan için özel ihtiyaçlar",
      "Yedek gözlük, diş protezi gibi kişisel malzemeler",
      "Aile iletişim planı ve önemli numaraların yazılı kopyası"
    ]
  },
  {
    id: "aile-plani", name: "Aile Afet ve Acil Durum Planı", icon: "family",
    summary: "Kim, nerede, nasıl buluşacak? Önceden netleştirin.",
    intro: "Afet anında panik ve iletişim kesintisi, doğru davranışı zorlaştırır. Aile bireyleriyle birlikte yazılı bir plan yapmak ve bunu yılda en az bir kez tatbik etmek, belirsizliği azaltır. Plan; buluşma noktası, iletişim zinciri ve özel ihtiyaçları kapsamalıdır.",
    items: [
      "İki farklı buluşma noktası belirleyin (ev yakını ve mahalle dışı)",
      "Her bireyin rolünü ve sorumluluğunu yazılı hâle getirin",
      "Şehir dışında bir iletişim kişisi belirleyin",
      "Çocukların okul tahliye planını öğrenin",
      "Yaşlı, engelli ve evcil hayvanlar için özel plan yapın",
      "Kritik belgeleri su geçirmez dosyada saklayın",
      "Planı yılda bir kez gözden geçirin ve tatbik edin",
      "Herkesin plana kolayca ulaşabileceği bir kopya bulundurun"
    ]
  },
  {
    id: "toplanma-alanlari", name: "Güvenli Toplanma Alanları", icon: "pin",
    summary: "En yakın güvenli alanı ve alternatifini öğrenin.",
    intro: "Toplanma alanları, afet sonrası insanların bir araya gelerek bilgi alabildiği ve yardımın koordine edildiği açık alanlardır. Her birey evine ve iş yerine en yakın iki toplanma alanını önceden öğrenmeli, güzergâhı ailece yürümelidir.",
    items: [
      "Ev ve iş yerine en yakın iki toplanma alanını öğrenin",
      "Alanlara giden güvenli yürüyüş güzergâhını çıkarın",
      "Toplanma alanının bina, direk ve camlardan uzak olduğunu doğrulayın",
      "Gece ve gündüz ulaşımını ayrı ayrı deneyin",
      "Aile bireyleriyle buluşma noktasını paylaşın",
      "Yerel yönetimin güncel listesini takip edin"
    ]
  },
  {
    id: "iletisim-plani", name: "Acil İletişim Planı", icon: "signal",
    summary: "Hatlar kesildiğinde kısa mesaj ve tek kişi zinciri kullanın.",
    intro: "Afet sonrası telefon hatları yoğunlaşabilir. Uzun görüşmeler yerine kısa mesaj veya internet tabanlı uygulamalar tercih edilmelidir. Tek bir şehir dışı iletişim kişisi üzerinden haberleşmek, hatların daha verimli kullanılmasını sağlar.",
    items: [
      "Şehir dışından bir acil iletişim kişisi belirleyin",
      "Önemli numaraları yazılı ve çevrimdışı saklayın",
      "Kısa mesajla durum bildirme şablonu hazırlayın",
      "Aile bireylerinin konum paylaşımını nasıl kullanacağını belirleyin",
      "Şarj kaynağı ve yedek batarya bulundurun",
      "Ortak bir buluşma saati ve yeri kararlaştırın",
      "Resmî duyuru kanallarını takip edin, zincir mesaj paylaşmayın"
    ]
  },
  {
    id: "ev-guvenligi", name: "Ev ve Bina Güvenliği", icon: "home",
    summary: "Sabitleyin, kontrol edin, tahliye yolunu açık tutun.",
    intro: "Ev içindeki basit düzenlemeler, sarsıntı ve yangın sırasında yaralanma riskini azaltır. Binanın taşıyıcı sistemi ve zemin durumu ise mutlaka uzman değerlendirmesi gerektirir; bu konuda tahmin yürütmeyin.",
    items: [
      "Binayı yetkili bir uzmana değerlendirtin; çatlakları takip edin",
      "Dolap, kitaplık ve beyaz eşyayı duvara sabitleyin",
      "Ağır eşyaları alt raflara yerleştirin",
      "Yatak başucuna düşebilecek nesneleri kaldırın",
      "Gaz vanası, elektrik şalteri ve su vanasının yerini öğrenin",
      "Tahliye yolunu ve yangın merdivenini açık tutun",
      "Duman dedektörü ve yangın söndürücü bulundurun",
      "Balkon ve pencerelere çocuk güvenliği önlemleri alın",
      "Asansör yerine merdiven kullanımını ailece benimseyin"
    ]
  },
  {
    id: "dogru-davranis", name: "Afet Anında Doğru Davranışlar", icon: "alert",
    summary: "Sakin kalın, talimatı izleyin, riski büyütmeyin.",
    intro: "Afet türüne göre doğru davranış değişir. Ortak ilke; sakin kalmak, çevredeki riski hızla değerlendirmek ve resmî talimatlara uymaktır. Panik hâlinde araç kullanmak veya merdivenlere yönelmek yaralanma riskini artırır.",
    items: [
      "Depremde: çök–kapan–tutun; sağlam masa yanında başınızı koruyun",
      "Depremde: merdiven ve asansör kullanmayın, balkona çıkmayın",
      "Selde: yükseğe çıkın, araçla suya girmeyin",
      "Yangında: 112'yi arayın, duman altında eğilerek tahliye olun",
      "Yangında: kapalı kapıyı açmadan önce sıcaklığını kontrol edin",
      "Fırtınada: pencereden uzak durun, açık alanda yüksek nesnelerden kaçının",
      "Heyelanda: yamaç altından ve dere yatağından uzaklaşın",
      "Her durumda: resmî uyarıları takip edin, söylenti yaymayın",
      "Acil hatları yalnızca gerçek ihtiyaçta arayın",
      "Komşularınıza ve özel ihtiyaç sahiplerine destek olun"
    ]
  },
  {
    id: "mahalle-hazirligi", name: "Mahalle Düzeyinde Afet Hazırlığı", icon: "users",
    summary: "Komşuluk ağı, afetin ilk müdahale kapasitesidir.",
    intro: "Afetin ilk saatlerinde en yakın destek çoğu zaman komşulardır. Mahalle ölçeğinde kurulan gönüllü ağlar; risk tespiti, toplanma alanı bakımı, kırılgan grupların belirlenmesi ve tatbikat konularında etkili olabilir.",
    items: [
      "Mahallenin afet risk ve kaynak haritasını çıkarın",
      "Gönüllü iletişim ve destek ağı kurun",
      "Yaşlı, engelli ve yalnız yaşayanları önceden belirleyin",
      "Toplanma alanlarının bakımını ve görünürlüğünü takip edin",
      "Yılda en az bir mahalle tatbikatı düzenleyin",
      "Yerel yönetim ve AFAD ile koordinasyon kurun"
    ]
  }
];

window.SOURCES = [
  { name: "AFAD", full: "Afet ve Acil Durum Yönetimi Başkanlığı", desc: "Afet planları, risk azaltma çalışmaları, acil müdahale ve istatistikler", url: "https://www.afad.gov.tr" },
  { name: "MTA", full: "Maden Tetkik ve Arama Genel Müdürlüğü", desc: "Jeolojik haritalar, diri fay ve heyelan envanterleri", url: "https://www.mta.gov.tr" },
  { name: "TÜİK", full: "Türkiye İstatistik Kurumu", desc: "Nüfus, yerleşim ve sosyoekonomik göstergeler", url: "https://www.tuik.gov.tr" },
  { name: "Meteoroloji Genel Müdürlüğü", full: "Meteoroloji Genel Müdürlüğü", desc: "Hava durumu, iklim ve meteorolojik uyarılar", url: "https://www.mgm.gov.tr" },
  { name: "DSİ", full: "Devlet Su İşleri Genel Müdürlüğü", desc: "Su kaynakları, taşkın ve kuraklık yönetimi", url: "https://www.dsi.gov.tr" },
  { name: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", full: "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı", desc: "Kentsel dönüşüm, yapı denetimi ve iklim politikaları", url: "https://www.csb.gov.tr" },
  { name: "Kandilli Rasathanesi ve DAE", full: "Boğaziçi Üniversitesi Kandilli Rasathanesi ve Deprem Araştırma Enstitüsü", desc: "Sismolojik izleme ve deprem araştırmaları", url: "http://www.koeri.boun.edu.tr" },
  { name: "UNDRR", full: "Birleşmiş Milletler Afet Risk Azaltma Ofisi", desc: "Sendai Çerçevesi ve küresel dirençlilik rehberleri", url: "https://www.undrr.org" },
  { name: "Dünya Bankası", full: "World Bank", desc: "Dirençli şehirler, risk finansmanı ve kalkınma verileri", url: "https://www.worldbank.org" },
  { name: "Copernicus", full: "Copernicus Acil Durum Yönetim Servisi", desc: "Uydu tabanlı afet haritalama ve iklim verileri", url: "https://emergency.copernicus.eu" }
];

window.FOCUS_AREAS = [
  { name: "Marmara Deprem Kuşağı", lat: 40.9, lon: 29.0, hazard: "deprem", text: "Kuzey Anadolu Fayı'nın batı kesimi; yoğun nüfus ve sanayi." },
  { name: "Doğu Anadolu Fayı", lat: 37.6, lon: 37.0, hazard: "deprem", text: "Hatay–Kahramanmaraş–Malatya hattı; 2023 depremlerinin etki alanı." },
  { name: "Van Gölü Havzası", lat: 38.5, lon: 43.4, hazard: "deprem", text: "Aktif faylar ve yüksek rakım; deprem ve heyelan etkileşimi." },
  { name: "Doğu Karadeniz", lat: 40.9, lon: 40.6, hazard: "sel", text: "Yoğun yağış, dik yamaçlar; sel, taşkın ve heyelan birlikte." },
  { name: "Ege–Akdeniz Yangın Kuşağı", lat: 37.0, lon: 28.3, hazard: "yangin", text: "Kızılçam ormanları, rüzgâr ve turizm yerleşimleri." },
  { name: "Konya Kapalı Havzası", lat: 37.9, lon: 32.5, hazard: "kuraklik", text: "Düşük yağış ve yoğun sulama; su açığı ve obruk riski." }
];

window.FAULTS = [
  { name: "Kuzey Anadolu Fayı (basitleştirilmiş)", color: "#D64545", coords: [
    [26.7,40.6],[27.8,40.65],[29.0,40.72],[29.9,40.75],[30.9,40.72],[31.7,40.78],[32.9,40.9],[34.0,41.0],[35.3,40.95],[36.6,40.6],[37.8,40.3],[38.8,39.95],[39.5,39.75],[40.2,39.55],[41.0,39.3]
  ]},
  { name: "Doğu Anadolu Fayı (basitleştirilmiş)", color: "#E2812F", coords: [
    [41.0,39.3],[40.5,38.9],[39.7,38.7],[39.2,38.55],[38.3,38.3],[37.4,37.85],[36.9,37.55],[36.2,36.4]
  ]}
];

window.UPDATES = [
  { date: "2026-12", title: "Dirençlilik puanlama ağırlıkları gözden geçirildi", text: "Yedi kategori ve ağırlıkları yöntem sayfasında yayımlandı." },
  { date: "2026-11", title: "81 il için tehlike göstergeleri yenilendi", text: "Bölgesel afet profilleri ve yerleşim özellikleri esas alındı." },
  { date: "2026-10", title: "Karşılaştırma aracına radar görünümü eklendi", text: "Dört şehre kadar yan yana kategori karşılaştırması." },
  { date: "2026-09", title: "Hazırlık rehberi kontrol listeleri eklendi", text: "İlerleme tarayıcınızda saklanır." }
];

window.FAQ = [
  { q: "Puanlar resmî kurum verisi mi?", a: "Hayır. Platformdaki tehlike ve dirençlilik puanları; kamuya açık bölgesel afet profilleri, yerleşim özellikleri ve gösterge niteliğindeki varsayımlar kullanılarak üretilmiş model tabanlı tahminlerdir. AFAD, TÜİK veya başka bir kurumun resmî skoru değildir ve resmî karşılaştırma amacıyla kullanılamaz. Nüfus ve yüzölçümü değerleri yaklaşık referans değerlerdir." },
  { q: "Tehlike ile dirençlilik arasındaki fark nedir?", a: "Tehlike, bir afetin o yerde meydana gelme ve zarar verme potansiyelidir. Dirençlilik ise şehrin bu tehlikeye karşı hazırlıklı olma, direnme, uyum sağlama ve hızla toparlanma kapasitesidir. Yüksek deprem tehlikesi olan bir şehir, güçlü yapı stoğu ve iyi hazırlıkla yüksek dirençliliğe sahip olabilir. Bu nedenle iki kavram tek bir puana indirgenmez." },
  { q: "Veriler ne sıklıkla güncellenir?", a: "Bu sürümde veri seti yıllık olarak revize edilmek üzere tasarlanmıştır. Gerçek zamanlı afet verisi sunulmaz; güncel uyarılar için AFAD ve Meteoroloji Genel Müdürlüğü resmî kanalları takip edilmelidir." },
  { q: "Şehir karşılaştırması nasıl yapılır?", a: "Karşılaştırma aracından en az iki, en fazla dört şehir seçin. Genel puan, yedi dirençlilik kategorisi, afet tehlikeleri ve temel göstergeler radar grafik, çubuk grafik ve tablo hâlinde karşılaştırılır. Farklı nüfus büyüklüklerine sahip şehirler için mutlak değerlerin yanında bağlam bilgisi de gösterilir." },
  { q: "Raporu nasıl dışa aktarabilirim?", a: "Şehir analizi veya karşılaştırma sayfasındaki 'PDF / Yazdır' butonu, tarayıcının yazdırma penceresini açar. 'Hedef: PDF olarak kaydet' seçeneğiyle raporu indirebilirsiniz. Yazdırma düzeni; menüleri ve etkileşimli filtreleri otomatik olarak gizler." }
];

window.EMERGENCY_NUMBERS = [
  { name: "Acil Çağrı", number: "112", desc: "Ambulans, itfaiye, jandarma ve AFAD koordinasyonu" },
  { name: "AFAD", number: "122", desc: "Afet ve acil durum bildirimi" },
  { name: "Orman Yangını", number: "177", desc: "Orman yangını ihbar hattı" },
  { name: "Meteoroloji", number: "151", desc: "Meteorolojik bilgi ve uyarılar" }
];
