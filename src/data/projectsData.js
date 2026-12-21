export const projectsList = [
  {
    id: 'embedded-systems-lab',
    titleKey: 'projects.embedded_systems_lab',
    descriptionKey: 'projects.embedded_systems_labDesc',
    tagKeys: [
      'projects.tags.C',
      'projects.tags.FreeRTOS',
      'projects.tags.BareMetal',
      'projects.tags.FPGA',
    ],
    github: 'https://github.com/yigitardakidiman/embedded-systems-lab',
    image: '/img/embedded-systems.webp',
    isOpenSource: true,
    featured: true,
    category: 'embedded',
    programmingLanguage: ['C', 'C++', 'Verilog'],
    caseStudy: {
      role: {
        tr: 'Gömülü Yazılım Geliştirici (Bireysel Ar-Ge & Portföy)',
        en: 'Embedded Software Developer (Solo R&D & Lab)',
      },
      problem: {
        tr: 'Mikrodenetleyici eğitim kaynakları genellikle tek bir geliştirme kartına veya hazır HAL kütüphanelerine bağımlı kalıyor. Farklı donanım mimarilerinde (ARM Cortex-M, ESP32, RISC-V, FPGA) register seviyesinden gerçek zamanlı işletim sistemine (RTOS) geçiş sürecini tek çatı altında karşılaştırmalı olarak belgeleyen uygulamalı bir mühendislik laboratuvarı oluşturmak hedeflendi.',
        en: 'Most microcontroller learning resources rely heavily on vendor HAL abstractions or target only a single board. This project aimed to build a unified, reproducible engineering lab documenting the progression from register-level bare-metal C to real-time operating systems (FreeRTOS), Embedded Linux, and FPGA design across 11 development boards.',
      },
      solution: {
        tr: 'Her modül doğrudan datasheet ve referans kılavuzları üzerinden bellek haritaları, kesme vektörleri (NVIC), DMA kanalları ve çevre birimi protokolleri (UART, SPI, I2C, CAN) baz alınarak yapılandırıldı. FreeRTOS katmanında görev zamanlama, kuyruk/semafor senkronizasyonu ve düşük gecikmeli sürücü mimarileri uygulandı.',
        en: 'Every module is structured directly around reference manuals—covering memory maps, interrupt controllers, DMA pipelines, and deterministic peripheral drivers (UART, SPI, I2C). On the RTOS layer, preemptive task scheduling, mutex/queue synchronization, and deterministic ISR-to-task handoffs were implemented.',
      },
      architectureSteps: {
        tr: [
          'Donanım & Register Katmanı (GPIO, Timer, Kesmeler, Bellek Haritası)',
          'Deterministik Sürücü & Haberleşme Katmanı (UART, SPI, I2C, DMA)',
          'Gerçek Zamanlı Çekirdek & Görev Yönetimi (FreeRTOS Queue / Semaphore)',
          'Çoklu Kart Doğrulama & FPGA Sayısal Tasarım Modülleri',
        ],
        en: [
          'Hardware & Register Layer (GPIO, Timers, Interrupts, Memory Map)',
          'Deterministic Driver & Bus Layer (UART, SPI, I2C, DMA)',
          'RTOS Kernel & Task Orchestration (FreeRTOS Queues & Semaphores)',
          'Multi-Board Verification & FPGA Digital Logic Modules',
        ],
      },
      outcomes: {
        tr: [
          '11 farklı geliştirme kartını kapsayan modüler ve tekrar üretilebilir açık kaynak laboratuvar mimarisi kuruldu.',
          'HAL soyutlaması olmadan doğrudan register manipülasyonu ile bellek ve CPU döngüsü verimliliği analiz edildi.',
          'Görev öncelik terslenmesi (priority inversion) ve kesme gecikmesi senaryoları gerçek donanım üzerinde test edildi.',
        ],
        en: [
          'Established a modular, reproducible open-source embedded engineering archive spanning 11 development boards.',
          'Benchmarked memory footprint and cycle efficiency of bare-metal register access versus HAL abstractions.',
          'Validated FreeRTOS task scheduling, priority inversion mitigation, and interrupt latency on physical hardware.',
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
    image: '/img/microsoft-rag.svg',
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

export const knowledgeBaseList = [
  {
    id: 'embedded-101',
    badgeKey: 'projects.badges.educationArchive',
    titleKey: 'projects.knowledgeBase.embedded101.title',
    descriptionKey: 'projects.knowledgeBase.embedded101.desc',
    modulesKey: 'projects.knowledgeBase.embedded101.modules',
    github: 'https://github.com/yigitardakidiman/embedded-systems-101',
  },
  {
    id: 'ceng215-codes',
    badgeKey: 'projects.badges.ceng215Archive',
    titleKey: 'projects.knowledgeBase.ceng215.title',
    descriptionKey: 'projects.knowledgeBase.ceng215.desc',
    modulesKey: 'projects.knowledgeBase.ceng215.modules',
    github: 'https://github.com/yigitardakidiman/ceng215-oop-csharp',
  },
];

export function getKnowledgeBase(t) {
  return knowledgeBaseList.map((item) => {
    const rawModules = t(item.modulesKey, { returnObjects: true });
    return {
      id: item.id,
      badge: t(item.badgeKey),
      title: t(item.titleKey),
      description: t(item.descriptionKey),
      modules: Array.isArray(rawModules) ? rawModules : [],
      github: item.github,
    };
  });
}
