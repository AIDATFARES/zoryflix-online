import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zoryflix Features: 4K IPTV with EPG, VOD & 3 Screens';
const description =
  'Zoryflix features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K & Full HD, an EPG guide, Xtream, M3U and MAG logins, 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV with a guide worth reading',
    text: 'Channels are grouped by type and country, each showing its logo and the programme on air. Hop between sport, news and entertainment with the remote and pin favourites to the top.',
    points: ['50,000+ live channels', 'Now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/zf-nbc-stations.webp',
    alt: 'Zoryflix player with local network stations listed by city, a live outdoor scene playing and the guide timeline',
    w: 1920,
    h: 968,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles when live TV can wait',
    text: 'Films and series get their own sections with posters and ratings. Episodes follow season order, and most players resume at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and short synopses', 'Resume where you stopped in most apps'],
    image: '/images/player/zf-netflix-movie-shelf.webp',
    alt: 'Zoryflix 4K movies category with rows of posters showing year and score',
    w: 1920,
    h: 965,
  },
  {
    eyebrow: 'Live sport',
    title: 'A game on every night',
    text: 'Basketball, hockey, baseball, football and motorsport each get their own groups, and many games have a channel to themselves, so the one you want is quick to find.',
    points: ['Sports networks and one-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/zf-basketball-night.webp',
    alt: 'Zoryflix player showing a basketball game on its own channel next to the sports channel list',
    w: 1920,
    h: 964,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Zoryflix"
        lead="One Zoryflix subscription joins live TV, an on-demand library, a TV guide and a choice of login types. This page explains what each means in daily use, so you know what is included before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every Zoryflix plan" id="all-features-title">
            Every [plan](/pricing/) has all of them, whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that suits your device. The [login types help article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that almost every player understands, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
