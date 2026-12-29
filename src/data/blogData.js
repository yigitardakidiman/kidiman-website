export const blogCategories = [
  { id: 'embedded', labelKey: 'blog.categories.embedded' },
  { id: 'systems', labelKey: 'blog.categories.systems' },
  { id: 'web', labelKey: 'blog.categories.web' },
];

/**
 * Blog yazıları, en yeni en üstte. Yeni yazı eklemek için:
 * 1. Metni src/content/blog/<id>.<dil>.md dosyasına koy (başlık hariç, `##` ile başlar).
 * 2. Buraya bilgilerini ekle. `langs` yalnızca metni yazılmış dilleri içerir;
 *    title, summary ve tags her dil için doldurulur.
 * 3. İstersen `cover` ile kapak ekle: public/img içinde 1200x750 (16:10) webp.
 * 4. Yazının içine görsel: public/img/blog içine webp koy, metinde tek başına bir satıra
 *    ![görselde ne var](/img/blog/ad.webp "Altındaki açıklama") yaz.
 * Yazı /{dil}/blog/<id> adresinde yayınlanır.
 */
export const blogPosts = [
  {
    id: 'esp32-led-yanmiyordu',
    date: '2026-12-25',
    category: 'embedded',
    langs: ['tr'],
    cover: '/img/blog-led-breadboard.webp',
    title: { tr: 'Kod çalışıyordu, LED yanmıyordu' },
    summary: {
      tr: 'ESP32 projemde kod yüklendi, program başladı ama LED yanmadı. Sorunun kodda mı devrede mi olduğunu tek bir kabloyla nasıl ayırdım?',
    },
    readMinutes: 3,
    tags: { tr: ['ESP32', 'Breadboard', 'Hata ayıklama'] },
  },
];

/** The language a post is shown in: the reader's if it exists, otherwise the one it was written in. */
export const getPostLang = (post, lang) => (post.langs.includes(lang) ? lang : post.langs[0]);

export const formatPostDate = (date, lang) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'tr-TR', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(date)
  );
