import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { getPlaceName, getPlacePath, nearbyPath, nearbyPlaces } from '@/content/nearby';
import { routeMapCopy, routeMapPath, routes } from '@/content/route-map';
import { topicHref } from '@/content/topics';
import { getAlternateLanguageLinks, getLocalePath, siteConfig } from '@/i18n/config';
import { routing } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const { title, description } = routeMapCopy[locale];
  const canonical = siteConfig.baseUrl + getLocalePath(locale, routeMapPath);
  return {
    title,
    description,
    alternates: { canonical, languages: getAlternateLanguageLinks(routeMapPath) },
    openGraph: { title, description, url: canonical, locale: siteConfig.openGraphLocale[locale], type: 'article' },
  };
}

export default async function RouteMapPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = routeMapCopy[locale];
  const places = new Map(nearbyPlaces.map((place) => [place.slug, place]));

  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-24 sm:px-6">
        <a className="underline underline-offset-4" href={getLocalePath(locale, nearbyPath)}>{t.directory}</a>
        <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">{t.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{t.intro}</p>
        <section className="mt-10" aria-labelledby="route-map-heading">
          <h2 id="route-map-heading" className="font-display text-2xl font-semibold">{t.map}</h2>
          <figure className="mt-3">
            <figcaption id="route-map-caption" className="mb-3">{t.mapHelp}</figcaption>
            <div
              role="region"
              aria-labelledby="route-map-heading"
              aria-describedby="route-map-caption"
              tabIndex={0}
              className="max-w-full overflow-x-auto rounded-xl border border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <svg
                viewBox="0 0 740 530"
                className="block h-auto w-full min-w-[650px]"
                role="img"
                aria-labelledby="route-map-svg-title"
              >
                <title id="route-map-svg-title">{t.map}</title>
                <rect width="740" height="530" fill="#cfe7ef" />
                <path d="M75 530 Q104 492 113 459 T157 405 Q172 383 177 345 T205 285 Q214 264 214 236 T239 187 Q260 160 273 130 Q300 123 327 128 T411 121 Q475 110 522 117 T573 95 Q600 77 629 87 T683 91 Q714 82 740 60 V530 Z" fill="#faf4df" stroke="#769c9b" strokeWidth="2" />
                <text x="54" y="199" fill="#234d63" fontSize="20">{t.sea}</text>
                <path d="M43 92 V53 M36 62 L43 53 50 62" fill="none" stroke="#234d63" strokeWidth="2" />
                <text x="43" y="45" textAnchor="middle" fill="#234d63" fontSize="15">{t.north}</text>
                <circle cx="183" cy="366" r="5" fill="#26384a" />
                <text x="195" y="371" fill="#26384a" fontSize="16">Rubjerg Knude Fyr</text>
                {routes.map((route, index) => (
                  <g key={route.id} fill={route.color}>
                    <text x={route.label[0]} y={route.label[1]} fontSize="15" fontWeight="700">{route.area}</text>
                    <polyline points={route.points.map((point) => point.join(',')).join(' ')}
                      fill="none" stroke={route.color} strokeWidth="3" strokeDasharray={route.dash} />
                    {route.points.map(([x, y], stop) => (
                      <g key={stop}>
                        <circle cx={x} cy={y} r="13" stroke="#fff" strokeWidth="2" />
                        <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
                          {index + 1}.{stop + 1}
                        </text>
                      </g>
                    ))}
                  </g>
                ))}
              </svg>
            </div>
          </figure>
          <ol className="mt-4 flex list-none flex-wrap gap-x-6 gap-y-2">
            {routes.map((route, index) => (
              <li key={route.id}>
                <a className="inline-block py-2 underline underline-offset-4" href={`#${route.id}`}>
                  {index + 1}. {t.routes[route.id].name}
                </a>
              </li>
            ))}
          </ol>
        </section>

        {routes.map((route, index) => {
          const copy = t.routes[route.id];
          return (
            <section key={route.id} id={route.id} className="mt-8 scroll-mt-24 rounded-xl border p-4 sm:p-6"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
              <h2 className="font-display text-2xl font-semibold">{index + 1}. {copy.name}</h2>
              <p className="mt-1 font-medium">{copy.plan}</p>
              <ol className="mt-4 space-y-4">
                {route.stops.map((slug, stop) => {
                  const place = places.get(slug);
                  if (!place) throw new Error(`Unknown travel map stop: ${slug}`);
                  return (
                    <li key={slug}>
                      <h3 className="font-semibold">
                        {index + 1}.{stop + 1}{' '}
                        <a href={getLocalePath(locale, getPlacePath(slug))} className="underline underline-offset-4">
                          {getPlaceName(place, locale)}
                        </a>
                      </h3>
                      <p className="mt-1 leading-relaxed">{copy.stops[stop]}</p>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-4 leading-relaxed">{copy.tip}</p>
              <details className="mt-4">
                <summary className="cursor-pointer py-2 font-medium">{t.sources}</summary>
                <ul className="mt-2 space-y-2">
                  {route.sources.map(([name, url]) => (
                    <li key={url}><a className="break-words underline underline-offset-4" href={url}>{name}</a></li>
                  ))}
                </ul>
              </details>
            </section>
          );
        })}

        <section className="mt-10 space-y-4" aria-labelledby="route-map-faq">
          <h2 id="route-map-faq" className="font-display text-2xl font-semibold">{t.faqTitle}</h2>
          {t.faq.map(([question, answer]) => (
            <div key={question}>
              <h3 className="font-semibold">{question}</h3>
              <p className="mt-1 leading-relaxed">{answer}</p>
            </div>
          ))}
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><a className="underline underline-offset-4" href="https://www.rejseplanen.dk/">Rejseplanen</a></li>
            <li><a className="underline underline-offset-4" href={topicHref('parking', locale)}>{t.parking}</a></li>
            <li><a className="underline underline-offset-4" href={topicHref('tractor', locale)}>{t.tractor}</a></li>
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
