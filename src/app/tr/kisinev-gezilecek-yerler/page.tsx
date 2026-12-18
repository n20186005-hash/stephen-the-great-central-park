import type { Metadata } from 'next';
import { BASE_URL, buildAlternates, TOPIC_PATHS, TURKISH_CITY_GUIDE } from '@/lib/seo';
import { findPlace } from '@/lib/nearby';
import { panel, textLink } from '@/components/nearby/NearbyNavigation';

const title = 'Kişinev’de Gezilecek Yerler | Merkezde Yürüyüş Rotası';
const description = 'Kişinev merkezini yürüyerek keşfedin: Ştefan cel Mare Parkı, Yazarlar Yolu, Zafer Takı ve İsa’nın Doğuşu Katedrali. Harita ve gezi ipuçları.';
const { languages } = buildAlternates(TOPIC_PATHS.thingsToDo, 'en');
const canonical = BASE_URL + TURKISH_CITY_GUIDE;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical, languages },
  openGraph: { title, description, url: canonical, locale: 'tr_TR', type: 'article', siteName: 'Stephen the Great Central Park' },
};

const touristOffice = 'https://visit.chisinau.md/en/obiective_turistice/';
const park = 'Grădina Publică Ștefan cel Mare și Sfânt, Chișinău, Moldova';
const monument = 'Monumentul lui Ștefan cel Mare și Sfânt, Chișinău, Moldova';
const alley = 'Aleea Clasicilor, Chișinău, Moldova';
const arch = 'Arcul de Triumf, Chișinău, Moldova';
const cathedral = 'Catedrala Mitropolitană Nașterea Domnului, Chișinău, Moldova';
const directions = new URLSearchParams({
  api: '1', origin: monument, destination: cathedral,
  waypoints: [alley, arch].join('|'), travelmode: 'walking',
});
const routeMap = 'https://www.google.com/maps/dir/?' + directions;
const mapPin = (query: string) =>
  'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });

const stops = [
  {
    id: 'merkez-parki',
    title: 'Ştefan cel Mare Merkez Parkı',
    content: 'Yürüyüşe bulvar kenarındaki Ştefan cel Mare heykelinden başlayın. Heykelin yanından parka girince ana yoldan Yazarlar Yolu’na geçin. Arkadaşlarınızla ayrı noktalardan geliyorsanız buluşma yeri olarak heykeli seçin. Haritada parkın ortasına konan işaret sizi başka bir girişe götürebilir.',
    pin: park,
    source: touristOffice + 'gradina-publica-stefan-cel-mare-si-sfant/',
  },
  {
    id: 'yazarlar-yolu',
    title: 'Yazarlar Yolu (Aleea Clasicilor)',
    content: 'İki yana sıralanan büstlerde önce isimlere bakın. Öykücü Ion Creangă ve tarihçi Dimitrie Cantemir’in büstleri 1957’de yerleştirilmiş. Yol 1958’de on iki büstle açılmış. Parktaki Puşkin büstü ise 1885’ten kalma. Daha uzun durmak isterseniz kenara çekilip geçişi açık bırakın.',
    pin: alley,
    source: touristOffice + 'aleea-clasicilor/',
  },
  {
    id: 'zafer-taki',
    title: 'Zafer Takı (Arcul de Triumf)',
    content: 'Heykelin bulunduğu köşeye dönün ve Zafer Takı yönüne ilerleyin. Meydan tarafına işaretli yaya geçidinden geçin. Takın açıklığından çan kulesine bakın. Kuleye doğru yürüyüp arkanıza döndüğünüzde takın katedral avlusuyla aynı hat üzerinde durduğunu görebilirsiniz.',
    pin: arch,
    source: touristOffice + 'arcul-de-triumf/',
  },
  {
    id: 'katedral',
    title: 'İsa’nın Doğuşu Katedrali (Catedrala Nașterea Domnului)',
    content: 'Takın arkasından katedral bahçesine girin. Önce bağımsız çan kulesini, ardından katedralin kubbesini görün. Ayin sırasında dışarıda dolaşabilir, içeri girmek için daha sakin bir zamana dönebilirsiniz. Yazarlar Yolu’nu arıyorsanız bu bahçe yerine Ştefan cel Mare Parkı’na gidin.',
    pin: cathedral,
    source: touristOffice + 'catedrala-nasterea-domnului-clopotnita-arcul-de-triumf/',
  },
];

const faq = [
  ['Dört durağa ne kadar zaman ayırmalıyım?', 'Fotoğraf ve kısa duraklamalar için 45–60 dakika ayırın. İlk 20 dakikayı parka ve büstlere bırakabilir, kalan sürede takı ve katedral bahçesini gezebilirsiniz. Ayin ya da uzun bir mola planlıyorsanız süreyi uzatın.'],
  ['Hangi noktadan başlamak en kolay?', 'Haritada Monumentul lui Ștefan cel Mare și Sfânt adını arayın. Park içinde buluşmak yerine girişteki bronz heykeli seçerseniz grubunuz aynı noktaya gelir.'],
  ['Zafer Takı’na önce ulaşırsam rotayı ters yürüyebilir miyim?', 'Evet. Önce çan kulesi ve katedrali görün, sonra işaretli geçitten Ştefan cel Mare heykeline dönün. Geziyi Yazarlar Yolu’nda ve parkta bitirin.'],
  ['Yazarlar Yolu ile katedral aynı parkta mı?', 'Yazarlar Yolu Ştefan cel Mare Parkı’nın içinde. Katedral ve çan kulesi ayrı bir bahçede, Zafer Takı’nın arkasında. Haritada Aleea Clasicilor ve Parcul Catedralei adlarını ayrı ayrı arayın.'],
  ['Katedral kapalıysa ne görebilirim?', 'Meydandan takı, bağımsız çan kulesini ve kubbeyi görebilirsiniz. Takın açıklığından kuleye doğru bakarak üç yapının nasıl sıralandığını görün.'],
  ['Yağmur başlarsa yürüyüşü nasıl kısaltabilirim?', 'Parkta iç yollara sapmadan Yazarlar Yolu’na gidip heykel tarafına dönün. Tak ve katedralin dışını meydandan görün. İç mekâna geçmek isterseniz 31 August 1989 Caddesi’ndeki Ulusal Tarih Müzesi’nin o günkü son giriş saatini kontrol edin.'],
];

export default function TurkishCityGuide() {
  const image = findPlace('alley-of-classics')?.image;

  return (
    <>
      <header className="border-b border-[var(--border-color)]">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="/en" lang="en" hrefLang="en" className="font-display font-semibold">
            Stephen the Great Central Park
          </a>
          <nav aria-label="Rehberin dilleri" className="flex flex-wrap gap-x-4 text-sm">
            <span aria-current="page">Türkçe</span>
            <a className={textLink} href={languages.en} lang="en" hrefLang="en">English</a>
            <a className={textLink} href={languages.ro} lang="ro" hrefLang="ro">Română</a>
            <a className={textLink} href={languages.es} lang="es" hrefLang="es">Español</a>
            <a className={textLink} href={languages.zh} lang="zh" hrefLang="zh">中文</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="mb-4 font-display text-3xl font-bold sm:text-5xl">
          Kişinev’de gezilecek yerler: merkezde yürüyüş rotası
        </h1>
        <p className="mb-6 text-lg leading-relaxed text-[var(--text-secondary)]">
          Moldova’nın başkenti Kişinev’de (Chișinău) kısa bir yürüyüşe Ştefan cel Mare heykelinden başlayın.
          Parkta Yazarlar Yolu’nu görün, sonra Zafer Takı’ndan katedrale geçin.
          Yaklaşık bir saatlik bu rota için duraklar arasında araca gerek yok.
        </p>
        <a href={routeMap} className="inline-block rounded-lg bg-[var(--accent)] px-4 py-3 font-semibold text-white">
          Yürüyüş rotasını Google Haritalar’da aç
        </a>
        <nav aria-label="Yürüyüş durakları" className="my-8">
          <ol className="grid list-decimal gap-2 ps-6 sm:grid-cols-2">
            {stops.map((stop) => <li key={stop.id}><a className={textLink} href={'#' + stop.id}>{stop.title}</a></li>)}
          </ol>
        </nav>
        {image && (
          <figure className="mb-10">
            <img src={image.path} alt="Parktaki Yazarlar Yolu’nda ağaçlar arasında bir yazar büstü"
              className="max-h-[55vh] w-full rounded-xl object-contain" />
            <figcaption className="mt-2 text-sm">
              Yazarlar Yolu’ndaki büstlerden biri · <a className={textLink} href={image.source}>{image.credit}</a>
            </figcaption>
          </figure>
        )}
        <div className="space-y-8">
          {stops.map((stop) => (
            <section key={stop.id} id={stop.id} className="scroll-mt-6">
              <h2 className="mb-2 font-display text-2xl font-semibold">{stop.title}</h2>
              <p className="mb-3 leading-relaxed text-[var(--text-secondary)]">{stop.content}</p>
              <a className={textLink} href={mapPin(stop.pin)}>Haritada göster<span className="sr-only"> · {stop.title}</span></a>
              <span className="mx-2">·</span>
              <a className={textLink} href={stop.source}>Visit Chișinău<span className="sr-only"> · {stop.title}</span></a>
            </section>
          ))}
        </div>
        <section className={`mt-10 p-5 sm:p-7 ${panel}`}>
          <h2 className="mb-5 font-display text-2xl font-semibold">Sık sorulan sorular</h2>
          <dl className="space-y-5">
            {faq.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}
