import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyNavigation, { panel, textLink } from '@/components/nearby/NearbyNavigation';
import { Link, routing } from '@/i18n/routing';
import { buildAlternates, ogLocale } from '@/lib/seo';
import { findPlace, NEARBY_PATH, PARK_MAP } from '@/lib/nearby';
import { indexGuide, walks } from '@/lib/nearby/index-guide';
import { labels } from '@/lib/nearby/labels';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const { title, description } = labels[locale];
  const alternates = buildAlternates(NEARBY_PATH, locale);

  return {
    title,
    description,
    keywords: [labels[locale].nearby, 'Chișinău', 'Ștefan cel Mare'],
    alternates,
    openGraph: { title, description, url: alternates.canonical, locale: ogLocale(locale), type: 'website' },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = labels[locale];
  const guide = indexGuide[locale];

  return (
    <>
      <Header solid />
      <main className="pt-16">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <Link href="/" className={textLink}>{t.home}</Link>
          <h1 className="my-4 font-display text-4xl font-bold sm:text-5xl">{t.title}</h1>
          <p className="max-w-2xl text-lg text-[var(--text-secondary)]">{t.description}</p>
          <a href="#nearby" className={`mt-5 me-5 inline-block ${textLink}`}>{t.all}</a>
          <a className={`mt-5 inline-block ${textLink}`} href={PARK_MAP}>{t.showMap} · {t.home}</a>
        </div>
        <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
          <h2 className="mb-5 font-display text-3xl font-semibold">{guide.heading}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {walks.map(([first, ...stops], index) => {
              const [title, description] = guide.walks[index];
              const photo = findPlace(first);
              return (
                <article key={first} className={`overflow-hidden ${panel}`}>
                  {photo?.image && (
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photo.image.path} alt={photo.copy[locale].caption} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                      <figcaption className="px-5 pt-2 text-xs text-[var(--text-secondary)]">
                        <a href={photo.image.source} className={textLink}>{photo.image.credit}</a>
                      </figcaption>
                    </figure>
                  )}
                  <div className="p-5">
                    <h3 className="mb-2 font-display text-xl font-semibold">{title}</h3>
                    <p className="mb-4 text-[var(--text-secondary)]">{description}</p>
                    <ol className="list-decimal space-y-1 ps-5">
                      {[first, ...stops].map((slug) => {
                        const place = findPlace(slug);
                        return place && (
                          <li key={slug}>
                            <Link href={{ pathname: '/nearby/[slug]', params: { slug } }} className={textLink}>{place.copy[locale].name}</Link>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <NearbyNavigation locale={locale} />
        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <h2 className="mb-4 font-display text-3xl font-semibold">{t.faq}</h2>
          <dl className={`space-y-5 p-5 sm:p-6 ${panel}`}>
            {guide.faq.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-semibold">{question}</dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  );
}
