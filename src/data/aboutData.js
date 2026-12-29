// Hakkımda sayfasının elle güncellenen bölümleri.

/** "Şu an" bölümü. `to` site içi adrestir (dil öneki olmadan). */
export const now = {
  text: {
    tr: "ESP32 projelerine devam ediyorum. Sırada UART konsolu ve ADC var.",
    en: 'Working through my ESP32 projects. Next up: UART console and ADC.',
  },
  to: 'projects/embedded-systems-lab',
};

/** Deneyim, eğitim ve topluluk: her kurumda adımlar en yeniden eskiye sıralanır. */
export const experience = {
  logo: '/img/logos/volinor.webp',
  name: { tr: 'Volinor Savunma ve Teknoloji A.Ş.', en: 'Volinor Savunma ve Teknoloji A.Ş.' },
  steps: [
    {
      title: { tr: 'Yazılım Geliştirici', en: 'Software Developer' },
      dates: { tr: 'Eyl 2026 - Günümüz', en: 'Sep 2026 - Present' },
      note: {
        tr: 'Okulun yanında yarı zamanlı çalışıyorum.',
        en: 'I work part-time alongside my studies.',
      },
      current: true,
    },
    {
      title: { tr: 'Yazılım Mühendisliği Stajyeri', en: 'Software Engineering Intern' },
      dates: { tr: 'Haz 2026 - Ağu 2026', en: 'Jun 2026 - Aug 2026' },
      note: {
        tr: 'React ve Three.js ile şirket sitesine etkileşimli 3D görseller ekledim.',
        en: 'Added interactive 3D visuals to the company website with React and Three.js.',
      },
    },
  ],
};

export const education = {
  logo: '/img/logos/ostim-teknik.webp',
  name: { tr: 'OSTİM Teknik Üniversitesi', en: 'OSTIM Technical University' },
  steps: [
    {
      title: { tr: 'Yazılım Mühendisliği', en: 'Software Engineering' },
      dates: { tr: '2024 - Günümüz', en: '2024 - Present' },
      note: {
        tr: '2. sınıf, İngilizce program. Not ortalamam 3.41 / 4.00.',
        en: 'Second year, taught in English. GPA 3.41 / 4.00.',
      },
      current: true,
    },
  ],
};

export const club = {
  logo: '/img/logos/hsd.webp',
  name: { tr: 'HSD OSTİMTECH', en: 'HSD OSTİMTECH' },
  steps: [
    {
      title: { tr: 'Teknoloji ve Proje Komitesi Başkanı', en: 'Head of Technology and Project Committee' },
      dates: { tr: 'Eki 2026 - Günümüz', en: 'Oct 2026 - Present' },
      note: {
        tr: 'Komitenin projelerini yönetiyor, üyelere eğitim rehberleri hazırlıyorum.',
        en: "I lead the committee's projects and write learning guides for its members.",
      },
      current: true,
    },
    {
      title: { tr: 'Teknoloji ve Proje Komitesi Üyesi', en: 'Technology and Project Committee Member' },
      dates: { tr: 'Kas 2025 - Eki 2026', en: 'Nov 2025 - Oct 2026' },
      note: {
        tr: 'Bir hackathon ve bir teknik etkinliğin organizasyonunda görev aldım.',
        en: 'Helped organise a hackathon and a technical event.',
      },
    },
  ],
};

/**
 * En yeni en üstte. Belge görseli public/img/certificates/<id>.webp (720x508).
 * `url` (belgenin doğrulama sayfası) isteğe bağlıdır.
 */
export const certificates = [
  {
    id: 'scrimba-tricky-parts',
    title: 'The Tricky Parts of JavaScript',
    issuer: 'Scrimba',
    date: '2026-09',
    url: 'https://scrimba.com/@yigitardakidiman:certs;cert24zAwPPowYY4VcS1j8DnXVnJgWGqsQk81MKEp',
  },
  {
    id: 'scrimba-learn-javascript',
    title: 'Learn JavaScript',
    issuer: 'Scrimba',
    date: '2026-08',
    url: 'https://scrimba.com/@yigitardakidiman:certs;cert24zAwPPowYY4VcS1j8DnXVqXewj1QB4ihrzDi',
  },
  {
    id: 'microsoft-ai-innovators',
    title: 'AI Innovators Summer Internship Program',
    issuer: 'Microsoft',
    date: '2026-08',
  },
  {
    id: 'btk-html5',
    title: 'HTML5 ile Web Geliştirme',
    issuer: 'BTK Akademi',
    date: '2026-04',
    url: 'https://www.btkakademi.gov.tr/portal/certificate/validate?certificateId=ax1hrgqoPv',
  },
  {
    id: 'canva-temel',
    title: 'Canva Temel Eğitimi',
    issuer: 'Etkin Kampüs',
    date: '2026-03',
    url: 'https://digicertify.net/c/NY78wxy4',
  },
  {
    id: 'garanti-bbva-genc',
    title: 'Yeni Nesil Kariyer Okulu: Sürdürülebilirlik Serisi',
    issuer: 'Garanti BBVA Genç',
    date: '2026-03',
    url: 'https://anbeankampus.co/sertifika/069b5121-bc81-4457',
  },
  {
    id: 'btk-git',
    title: 'Versiyon Kontrolleri: Git ve GitHub',
    issuer: 'BTK Akademi',
    date: '2026-01',
    url: 'https://www.btkakademi.gov.tr/portal/certificate/validate?certificateId=MAZUEZeZJl',
  },
  {
    id: 'ostim-debate',
    title: '2nd International Debate',
    issuer: 'OSTİM Teknik Üniversitesi',
    date: '2025-05',
  },
  {
    id: 'talentcoders-techcamp',
    title: 'TalentCoders TechCamp 2',
    issuer: 'TalentCoders',
    date: '2025-01',
    url: 'https://globallycheck.com/CertificateRepo/TC2D180AAF8.jpg',
  },
  {
    id: 'btk-python',
    title: 'Python Programlama',
    issuer: 'BTK Akademi',
    date: '2019-11',
  },
];
