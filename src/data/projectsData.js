const LAB_ESP32 = 'https://github.com/yigitardakidiman/embedded-systems-lab/tree/main/01_ESP_WROOM_32/01_beginner';

/** ESP32 laboratuvarındaki ilerleme. Ana sayfa ve proje detayı buradan okur; `href` olan adım bitmiştir. */
export const labSteps = [
  {
    name: { tr: 'Buton ve LED', en: 'Button and LED' },
    detail: {
      tr: 'BOOT butonuna her basışta LED yanar ya da söner',
      en: 'each press of the BOOT button toggles the LED',
    },
    href: `${LAB_ESP32}/01_gpio_blink_and_button`,
  },
  {
    name: { tr: 'Kesme ve debounce', en: 'Interrupts and debounce' },
    detail: { tr: 'tek butonla dört modlu LED paneli', en: 'a four-mode LED panel on one button' },
    href: `${LAB_ESP32}/02_gpio_interrupt_debounce`,
  },
  {
    name: { tr: 'Zamanlayıcı ve PWM', en: 'Hardware timer and PWM' },
    detail: { tr: 'nefes alır gibi parlayıp sönen LED', en: 'an LED that fades in and out like breathing' },
    href: `${LAB_ESP32}/03_gptimer_ledc_breathe`,
  },
  { name: { tr: 'UART konsolu ve ADC', en: 'UART console and ADC' } },
];

function describeLabSteps(lang) {
  return labSteps.map(({ name, detail, href }) =>
    href
      ? `${name[lang]}: ${detail[lang]} (${lang === 'tr' ? 'bitti' : 'done'})`
      : `${lang === 'tr' ? 'Sırada' : 'Next'}: ${name[lang]}`
  );
}

export const projectsList = [
  {
    id: 'embedded-systems-lab',
    titleKey: 'projects.embedded_systems_lab',
    descriptionKey: 'projects.embedded_systems_labDesc',
    tagKeys: [
      'projects.tags.C',
      'projects.tags.ESP32',
      'projects.tags.ESPIDF',
    ],
    github: 'https://github.com/yigitardakidiman/embedded-systems-lab',
    image: '/img/embedded-systems.webp',
    isOpenSource: true,
    featured: true,
    category: 'embedded',
    programmingLanguage: ['C'],
    caseStudy: {
      role: {
        tr: 'Kendi öğrenme projem',
        en: 'My own learning project',
      },
      problem: {
        tr: 'Gömülü sistemleri sadece okuyarak öğrenmek istemedim. Elimdeki 11 geliştirme kartının her biri için 12 projelik bir plan çıkardım. ESP32 ile başladım, o bitmeden sıradaki karta geçmiyorum.',
        en: "I didn't want to learn embedded systems just by reading. I planned 12 projects for each of the 11 development boards I have. I started with the ESP32 and won't move to the next board until it's done.",
      },
      solution: {
        tr: 'Her projede önce ilgili konunun notlarına çalışıyorum, sonra devreyi kurup C ve ESP-IDF ile kodluyorum. Bağlantıları, pin seçimlerinin sebebini, karşılaştığım hataları ve çözümlerini projenin README dosyasına yazıyorum. Kodda yapay zekâdan yardım aldığım yerleri de orada belirtiyorum.',
        en: 'For each project I study my notes on the topic, build the circuit, then code it in C with ESP-IDF. The wiring, the reasons behind the pin choices, and the bugs I hit with their fixes all go into the project README. Where I had AI help with the code, the README says so.',
      },
      stepsHeading: { tr: 'Projeler', en: 'Projects' },
      architectureSteps: { tr: describeLabSteps('tr'), en: describeLabSteps('en') },
      outcomes: {
        tr: [
          'Planlanan 132 projenin 3\'ü bitti, üçü de ESP-WROOM-32 üzerinde.',
          'LED yanmadığında sorunun kodda mı devrede mi olduğunu ayırmayı öğrendim.',
          'Kesme fonksiyonunu kısa tutmayı, zamanı beklemeden ölçmeyi ve buton sıçramasını yazılımla ayıklamayı denedim.',
        ],
        en: [
          '3 of the 132 planned projects are done, all on the ESP-WROOM-32.',
          'When an LED stayed dark, I learned how to tell whether the code or the circuit was at fault.',
          'I practised keeping interrupt handlers short, timing without blocking, and filtering button bounce in software.',
        ],
      },
    },
  },
  {
    id: 'esp32c3-homekit-rgb',
    titleKey: 'projects.esp32c3_homekit_rgb',
    descriptionKey: 'projects.esp32c3_homekit_rgbDesc',
    tagKeys: [
      'projects.tags.ESPIDF',
      'projects.tags.HomeKit',
      'projects.tags.C',
      'projects.tags.PWM',
    ],
    github: 'https://github.com/yigitardakidiman/esp32c3-homekit-rgb',
    image: '/img/esp32c3-homekit-rgb.webp',
    isOpenSource: true,
    featured: false,
    category: 'embedded',
    programmingLanguage: ['C'],
    caseStudy: {
      role: {
        tr: 'Gömülü Yazılım Geliştirici (ESP-IDF & IoT Firmware)',
        en: 'Embedded Software Developer (ESP-IDF & IoT Firmware)',
      },
      problem: {
        tr: 'Akıllı ev aydınlatma projelerinde Apple Home ekosistemiyle entegrasyon genellikle Homebridge, Home Assistant veya harici bir köprü (hub) cihazı gerektirir. Ayrıca standart 8-bit lineer PWM sinyalleri düşük parlaklık seviyelerinde gözle görülür titreşim (flicker) ve sert renk geçişlerine yol açar.',
        en: 'Integrating custom DIY lighting hardware with Apple Home typically relies on external bridges like Homebridge or Home Assistant. Meanwhile, naive 8-bit linear PWM driving causes visible flicker and harsh color stepping at low brightness levels.',
      },
      solution: {
        tr: 'Espressif ESP-IDF ve resmi esp-homekit-sdk kullanılarak ESP32-C3 Mini üzerinde doğrudan Wi-Fi üzerinden çalışan native HomeKit Accessory Protocol (HAP) firmware’i geliştirildi. Güç, Parlaklık, Hue ve Saturation karakteristikleri 12-bit 5 kHz LEDC PWM, Gamma 2.2 düzeltmesi ve HSV→RGB renk dönüşümü ile pürüzsüz sürüldü.',
        en: 'Built a standalone native Apple HomeKit (HAP over Wi-Fi) firmware in C on ESP-IDF for the ESP32-C3 Mini using esp-homekit-sdk—requiring zero external bridges. Power, Brightness, Hue, and Saturation characteristics drive a 12-bit 5 kHz LEDC PWM pipeline with Gamma 2.2 correction and HSV-to-RGB color conversion.',
      },
      architectureSteps: {
        tr: [
          'Native Apple HomeKit (HAP) Lightbulb Servisi & QR Eşleştirme Akışı',
          'HSV → RGB Dönüşümü & Gamma 2.2 Algısal Parlaklık Düzeltmesi',
          '12-bit 5 kHz LEDC PWM Sürücüsü (Common Cathode / Anode Kconfig Desteği)',
          'Özel 4 MB OTA + factory_nvs Partition Tablosu & GPIO 9 Reset Yönetimi',
        ],
        en: [
          'Native Apple HomeKit (HAP) Lightbulb Service & QR Pairing Flow',
          'HSV-to-RGB Color Math & Gamma 2.2 Perceptual Brightness Correction',
          '12-bit 5 kHz LEDC PWM Driver (Common Cathode / Anode via Kconfig)',
          'Custom 4 MB OTA + factory_nvs Partition Table & GPIO 9 Reset Handler',
        ],
      },
      outcomes: {
        tr: [
          'Herhangi bir harici köprü veya sunucu olmadan iPhone/iPad Apple Ev uygulamasıyla doğrudan eşleşen firmware üretildi.',
          '12-bit PWM ve Gamma 2.2 eğrisi sayesinde düşük parlaklıklarda dahi titreşimsiz ve doğal renk geçişleri elde edildi.',
          'menuconfig (Kconfig) üzerinden pin eşleme, Common Anode tersleme ve GPIO 9 üzerinden 3 sn Wi-Fi / 10 sn fabrika sıfırlama desteği eklendi.',
        ],
        en: [
          'Shipped a bridge-free firmware that pairs directly with the native Apple Home app on iPhone and iPad.',
          'Achieved flicker-free dimming and smooth color transitions even at low brightness via 12-bit 5 kHz PWM and Gamma 2.2 correction.',
          'Added full menuconfig (Kconfig) hardware configurability and onboard GPIO 9 button handling (3 s Wi-Fi reset, 10 s HomeKit factory reset).',
        ],
      },
    },
  },
  {
    id: 'embedded-101',
    titleKey: 'projects.embedded_101',
    descriptionKey: 'projects.embedded_101Desc',
    tagKeys: ['projects.tags.EmbeddedSystems', 'projects.tags.C'],
    github: 'https://github.com/yigitardakidiman/embedded-systems-101',
    image: '/img/embedded-101.webp',
    isOpenSource: true,
    featured: false,
    category: 'embedded',
    caseStudy: {
      role: {
        tr: 'Kendi öğrenme notlarım',
        en: 'My own study notes',
      },
      problem: {
        tr: 'Gömülü sistemlere başlarken konular dağınıktı: biraz elektronik, biraz C, biraz mikrodenetleyici. Hepsini hangi sırayla öğreneceğimi görebileceğim tek bir yer istedim.',
        en: 'When I started with embedded systems the topics were scattered: some electronics, some C, some microcontrollers. I wanted one place that showed me what to learn and in which order.',
      },
      solution: {
        tr: 'Konuları öğrenme sırasına göre 16 nota böldüm. Önce ilgili notu çalışıyorum, sonra Embedded Systems Lab\'da projesini yapıyorum, orada öğrendiğimi de nota geri yazıyorum. Çalışırken yapay zekâyı bana soru soran bir eğitmen gibi kullanıyorum.',
        en: 'I split the topics into 16 notes in learning order. I study the note first, build the matching project in Embedded Systems Lab, then write what I learned back into the note. While studying I use AI as a tutor that asks me questions.',
      },
      stepsHeading: { tr: 'Konular', en: 'Topics' },
      architectureSteps: {
        tr: [
          'Sayısal ve elektriksel temeller: bit ve byte, lojik kapılar, temel elektronik, sinyaller',
          'Gömülü C ve mikrodenetleyici: C temelleri, algoritma, MCU mimarisi, pointer ve struct',
          'Çevre birimleri: kesmeler, zamanlayıcılar, ADC, UART, I2C ve SPI',
          'Sistem ve pratik: hata ayıklama, datasheet okuma, RTOS, motor ve güç',
        ],
        en: [
          'Digital and electrical basics: bits and bytes, logic gates, basic electronics, signals',
          'Embedded C and microcontrollers: C basics, algorithms, MCU architecture, pointers and structs',
          'Peripherals: interrupts, timers, ADC, UART, I2C and SPI',
          'System and practice: debugging, reading datasheets, RTOS, motors and power',
        ],
      },
      outcomes: {
        tr: [
          '16 konunun hepsinin notu var ve herkese açık.',
          'Her notun hangi lab projesinde uygulandığı README\'deki tabloda yazıyor.',
          'Lab ilerledikçe notları güncelliyorum.',
        ],
        en: [
          'All 16 topics have a note, and they are open to everyone.',
          'A table in the README shows which lab project uses each note.',
          'I keep updating the notes as the lab moves forward.',
        ],
      },
    },
  },
  {
    id: 'gitfetch-generator',
    titleKey: 'projects.gitfetch_generator',
    descriptionKey: 'projects.gitfetch_generatorDesc',
    tagKeys: [
      'projects.tags.React',
      'projects.tags.Typescript',
      'projects.tags.Tailwind',
    ],
    github: 'https://github.com/yigitardakidiman/gitfetch-readme-generator',
    link: 'https://gitfetch.kidiman.com/',
    image: '/img/gitfetch.webp',
    isOpenSource: true,
    featured: true,
    category: 'web',
    programmingLanguage: ['TypeScript', 'JavaScript'],
    caseStudy: {
      role: {
        tr: 'Frontend & Ürün Geliştirici',
        en: 'Frontend & Product Developer',
      },
      problem: {
        tr: 'Geliştiricilerin GitHub profil README dosyalarını sıfırdan Markdown, HTML tabloları ve dinamik rozet URL’leriyle biçimlendirmesi zaman alıcı ve hataya açık bir süreçti. Kod yazmadan canlı önizleme ile terminal (`neofetch`) estetiğinde ve modern kart düzeninde profil oluşturabilecekleri hızlı bir araç tasarlandı.',
        en: 'Hand-crafting GitHub profile READMEs with complex Markdown layouts, badge URLs, and SVG widgets is repetitive and error-prone. GitFetch was designed to let developers visually compose clean, terminal-inspired profile READMEs with instant live preview and one-click export.',
      },
      solution: {
        tr: 'React ve TypeScript ile tip güvenli bir bileşen/şablon motoru kuruldu. Kullanıcı girdileri anlık olarak AST benzeri yapılandırılmış bir state ağacında tutulup eşzamanlı olarak hem görsel önizlemeye hem de GitHub Flavored Markdown (GFM) çıktısına dönüştürüldü.',
        en: 'Built a type-safe template engine in React and TypeScript where form state maps deterministically to both a real-time visual preview pane and sanitized GitHub Flavored Markdown (GFM) output without requiring any backend server.',
      },
      architectureSteps: {
        tr: [
          'Kullanıcı Profil & Teknoloji Seçim Formu (TypeScript State)',
          'Şablon & Rozet Sentezleyici Motor (GFM Serializer)',
          'Eşzamanlı Canlı Önizleme & Kopyala/İndir Çıktı Katmanı',
        ],
        en: [
          'Developer Profile & Tech Stack Configurator (Typed State)',
          'Badge & Layout Synthesizer Engine (GFM Serializer)',
          'Split-Pane Live Preview & One-Click Markdown Export',
        ],
      },
      outcomes: {
        tr: [
          'Tamamen istemci taraflı (sıfır sunucu maliyeti) çalışan hızlı ve açık kaynaklı bir geliştirici aracı yayınlandı.',
          'Farklı ekran boyutlarında anlık önizleme ve temiz Markdown çıktısı üreten modüler şablon mimarisi geliştirildi.',
          '`gitfetch.kidiman.com` üzerinde canlı olarak kullanıma sunuldu.',
        ],
        en: [
          'Shipped a zero-backend, instant client-side developer tool live at gitfetch.kidiman.com.',
          'Engineered a clean serializer producing valid, copy-ready GitHub Flavored Markdown across multiple themes.',
          'Open-sourced the codebase with reusable typed UI components and responsive split-pane UX.',
        ],
      },
    },
  },
  {
    id: 'volinor',
    titleKey: 'projects.volinor',
    descriptionKey: 'projects.volinorDesc',
    tagKeys: [
      'projects.tags.React',
      'projects.tags.ThreeJS',
      'projects.tags.Django',
    ],
    link: 'https://www.volinor.com/',
    image: '/img/volinor.webp',
    isOpenSource: false,
    featured: true,
    category: 'web',
    programmingLanguage: ['JavaScript', 'Python'],
    caseStudy: {
      role: {
        tr: 'Full-Stack Yazılım Geliştirici — Volinor Savunma ve Teknoloji A.Ş.',
        en: 'Full-Stack Software Developer — Volinor Defense & Tech Inc.',
      },
      problem: {
        tr: 'Savunma ve mühendislik ürünlerinin statik görseller yerine doğrudan tarayıcı üzerinde 3 boyutlu olarak incelenebildiği, aynı zamanda ürün kataloğu, kimlik doğrulama ve kurumsal iletişim süreçlerini güvenli bir API üzerinden yöneten yüksek performanslı bir kurumsal web platformuna ihtiyaç duyuldu.',
        en: 'Volinor Defense needed a modern corporate platform capable of showcasing complex engineering products interactively in 3D on the web, backed by a secure API managing product catalogs, user authentication, and automated email workflows.',
      },
      solution: {
        tr: 'Ön yüzde React ve Three.js kullanılarak etkileşimli 3D ürün sahneleri ve duyarlı arayüzler geliştirildi. Arka yüzde ise Django REST Framework ile 3D model meta verileri, ürün katalog listelemeleri, kimlik doğrulama ve e-posta servislerini sunan ölçeklenebilir REST API uç noktaları inşa edildi.',
        en: 'Developed interactive 3D product showcase views on the frontend using React and Three.js, paired with a Django REST Framework backend serving 3D asset metadata, dynamic product catalogs, authentication endpoints, and transactional email services.',
      },
      architectureSteps: {
        tr: [
          'React & Three.js Etkileşimli 3D Ürün Görüntüleyici Arayüzü',
          'Django REST Framework API (Katalog, Kimlik Doğrulama, E-posta)',
          '3D Model Varlık Yönetimi & Optimize İçerik Teslimi',
        ],
        en: [
          'React & Three.js Interactive 3D Product Showcase UI',
          'Django REST Framework API (Catalog, Auth, Transactional Email)',
          '3D Model Asset Management & Optimized Web Delivery',
        ],
      },
      outcomes: {
        tr: [
          'Kurumsal ürünlerin tarayıcıda gerçek zamanlı 3D incelenmesini sağlayan tam entegre platform canlıya alındı.',
          '3D model yönetimi, katalog ve kimlik doğrulama uç noktaları modüler REST mimarisiyle standartlaştırıldı.',
          'Git tabanlı kod inceleme (code review) ve ekip içi sürüm yönetimi süreçlerinde aktif rol alındı.',
        ],
        en: [
          'Launched the production corporate web platform featuring real-time interactive 3D product inspection.',
          'Standardized REST API endpoints for 3D asset management, product listings, user auth, and email services.',
          'Collaborated across frontend and backend workflows via Git code reviews and iterative releases.',
        ],
      },
    },
  },
  {
    id: 'microsoft-rag',
    titleKey: 'projects.microsoft_rag',
    descriptionKey: 'projects.microsoft_ragDesc',
    tagKeys: [
      'projects.tags.Python',
      'projects.tags.RAG',
      'projects.tags.LocalAI',
    ],
    github: 'https://github.com/yigitardakidiman/microsoft-rag',
    image: '/img/microsoft-rag.webp',
    isOpenSource: true,
    featured: false,
    category: 'ai',
    programmingLanguage: ['Python'],
    caseStudy: {
      role: {
        tr: 'Yapay Zeka & Python Geliştirici',
        en: 'AI & Python Developer',
      },
      problem: {
        tr: 'Gizlilik gerektiren veya internet erişiminin bulunmadığı ortamlarda kurum içi dokümanları harici bulut LLM servislerine göndermeden doğal dilde sorgulayabilmek kritik bir ihtiyaçtır.',
        en: 'Organizations and developers handling sensitive documents or working in air-gapped environments need accurate natural-language Q&A without sending private data to external cloud LLM APIs.',
      },
      solution: {
        tr: 'Python ve Microsoft Foundry Local çalışma zamanı kullanılarak tamamen çevrimdışı çalışan bir Retrieval-Augmented Generation (RAG) hattı kuruldu. Yerel dokümanlar anlamlı parçalara (chunk) ayrılıp vektör indeksleme ile en alakalı bağlam yerel modele aktarıldı.',
        en: 'Built a fully offline Retrieval-Augmented Generation (RAG) pipeline in Python powered by Microsoft Foundry Local, chunking and indexing local documents so context-grounded answers are generated entirely on-device.',
      },
      architectureSteps: {
        tr: [
          'Yerel Doküman Okuma & Metin Parçalama (Chunking)',
          'Benzerlik Arama & Bağlam Getirme (Retrieval)',
          'Microsoft Foundry Local LLM ile Çevrimdışı Yanıt Üretimi',
        ],
        en: [
          'Local Document Ingestion & Semantic Chunking',
          'Context Retrieval & Relevance Ranking',
          'On-Device Answer Synthesis via Microsoft Foundry Local',
        ],
      },
      outcomes: {
        tr: [
          'İnternet bağlantısı gerektirmeden yerel dokümanlar üzerinde kaynak dayanaklı soru-cevap akışı sağlandı.',
          'Veri gizliliğini %100 cihaz içinde koruyan hafif ve genişletilebilir bir Python RAG mimarisi oluşturuldu.',
        ],
        en: [
          'Delivered grounded question-answering over local files with zero external network calls.',
          'Preserved 100% on-device data privacy while keeping the Python retrieval pipeline modular and extensible.',
        ],
      },
    },
  },
  {
    id: 'kidimusic-generator',
    titleKey: 'projects.kidimusic_generator',
    descriptionKey: 'projects.kidimusic_generatorDesc',
    tagKeys: [
      'projects.tags.Typescript',
      'projects.tags.JavaScript',
      'projects.tags.CSS',
    ],
    github: 'https://github.com/yigitardakidiman/kidimusic-generator-app',
    link: 'https://music.kidiman.com',
    image: '/img/kidimusic.webp',
    isOpenSource: true,
    featured: false,
    category: 'ai',
    programmingLanguage: ['TypeScript', 'JavaScript'],
    caseStudy: {
      role: {
        tr: 'Web & Ses Uygulaması Geliştirici',
        en: 'Web & Audio Application Developer',
      },
      problem: {
        tr: 'Metin tabanlı fikir ve atmosfer tariflerinden (prompt) hızlıca özgün müzik/melodi kesitleri üretip tarayıcıdan ayrılmadan dinleme ve dışa aktarma sürecini sadeleştiren bir web deneyimi tasarlamak amaçlandı.',
        en: 'Aimed to streamline prompt-driven music track creation so users can generate, preview in real time, and export custom audio tracks directly inside a clean browser interface.',
      },
      solution: {
        tr: 'TypeScript ile yapılandırılmış ses üretim ve oynatma kontrolleri geliştirildi; kullanıcıların oluşturduğu parçaları anında tarayıcıda dinleyip ses dosyası olarak indirebileceği akıcı bir arayüz kuruldu.',
        en: 'Engineered a responsive TypeScript web application with integrated audio playback controls, prompt presets, and direct audio file export.',
      },
      architectureSteps: {
        tr: [
          'Metin Yönlendirmesi (Prompt) & Tür Parametre Girişi',
          'Ses Sentezleme / Üretim İş Akışı',
          'Tarayıcı İçi Oynatıcı & Ses Dosyası Dışa Aktarma',
        ],
        en: [
          'Prompt & Musical Parameter Input',
          'Audio Track Generation Pipeline',
          'In-Browser Audio Player & File Export',
        ],
      },
      outcomes: {
        tr: [
          'Tarayıcı içi anlık ses önizleme ve indirme akışına sahip tam işlevsel web uygulaması `music.kidiman.com` adresinde yayınlandı.',
          'Asenkron üretim durumları ve medya oynatıcı kontrolleri temiz bir kullanıcı deneyimiyle birleştirildi.',
        ],
        en: [
          'Deployed the live application at music.kidiman.com with seamless in-browser playback and file download.',
          'Designed clear loading states and responsive media controls for smooth mobile and desktop usage.',
        ],
      },
    },
  },
  {
    id: 'simple-banking-system',
    titleKey: 'projects.simple_banking_system',
    descriptionKey: 'projects.simple_banking_systemDesc',
    tagKeys: [
      'projects.tags.Python',
      'projects.tags.OOP',
      'projects.tags.DataStructures',
    ],
    github: 'https://github.com/yigitardakidiman/ceng110-banking-system',
    image: '/img/banking.webp',
    isOpenSource: true,
    featured: false,
    category: 'software',
    programmingLanguage: ['Python'],
    caseStudy: {
      role: {
        tr: 'Yazılım Mühendisliği Öğrencisi — Akademik Proje',
        en: 'Software Engineering Student — Core OOP Project',
      },
      problem: {
        tr: 'Hesap yönetimi, para yatırma/çekme, transfer doğrulaması ve işlem geçmişi tutarlılığını harici bir çerçeve kullanmadan saf Nesne Yönelimli Programlama (OOP) ilkeleriyle modellemek hedeflendi.',
        en: 'Modeled core retail banking operations—account lifecycle, balance validation, transfers, and transaction logs—using clean Object-Oriented Programming principles and data structures in Python.',
      },
      solution: {
        tr: 'Kapsülleme (encapsulation), kalıtım ve hata yakalama mekanizmaları kullanılarak hesap sınıfları, bakiye doğrulama kuralları ve kalıcı işlem kayıt yapısı modüler Python sınıflarıyla inşa edildi.',
        en: 'Designed encapsulated account and transaction classes with strict input validation, exception handling, and structured state persistence.',
      },
      architectureSteps: {
        tr: [
          'Komut Satırı Etkileşim & Giriş Doğrulama Katmanı',
          'OOP Hesap & İşlem Alan Modeli (Encapsulation & Validation)',
          'İşlem Geçmişi & Veri Tutarlılığı Katmanı',
        ],
        en: [
          'Interactive CLI & Input Validation Layer',
          'OOP Account & Transaction Domain Model',
          'Transaction History & State Persistence',
        ],
      },
      outcomes: {
        tr: [
          'Sınır durumlarına (yetersiz bakiye, geçersiz tutar, hatalı hesap) karşı dayanıklı alan modeli geliştirildi.',
          'Temiz sınıf sorumlulukları ile okunabilir ve genişletilebilir bir Python temel mimarisi oluşturuldu.',
        ],
        en: [
          'Handled edge cases including insufficient funds, invalid inputs, and atomic balance transfers cleanly.',
          'Demonstrated clean separation of concerns between CLI presentation and core banking domain logic.',
        ],
      },
    },
  },
];

export function getProjects(t, { featuredOnly = false } = {}) {
  const source = featuredOnly
    ? projectsList.filter((project) => project.featured)
    : projectsList;

  return source.map((project) => ({
    id: project.id,
    title: t(project.titleKey),
    description: t(project.descriptionKey),
    tags: project.tagKeys.map((key) => t(key)),
    github: project.github,
    link: project.link,
    image: project.image,
    isOpenSource: project.isOpenSource,
    featured: project.featured,
    category: project.category,
    programmingLanguage: project.programmingLanguage,
    caseStudy: project.caseStudy,
  }));
}

export function getProjectById(t, id) {
  const all = getProjects(t);
  return all.find((p) => p.id === id) || null;
}
