import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zoryflix About Us: Who Runs This IPTV Service';
const description =
  'Zoryflix: meet the team behind this IPTV service, with 50,000+ channels, 200,000+ VOD titles, a free trial and 24/7 WhatsApp help.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, install guides and [policies](/terms-of-service/) are published openly, so you decide with every fact in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'Zoryflix works on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Every [install guide](/installation/) deals with a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'Answers from people', text: 'Your message lands with a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About Zoryflix, the IPTV service"
        lead="Zoryflix is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule: no cable contract, no dish and no technical background needed. Some people write the name ZORYFLIX or Zory Flix, and all of them reach the same team."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/zf-hero-movie-night.webp" alt="Three friends sharing popcorn while watching a screen together, the kind of evening Zoryflix IPTV is made for" width={2560} height={1440} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We send live channels and an on-demand library through your home internet, in up to 4K. You put a player on a <Link href="/devices/">device you already own</Link>, type in the login we send, and the whole line-up appears sorted by type and country.
            </p>
            <h2>Why Zoryflix exists</h2>
            <p>
              Few homes watch on one screen any more. A match fills the lounge, someone follows a series on a tablet and the news runs on a phone. Zoryflix is built around that: <Link href="/pricing/">plans you can read at a glance</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and support that never assumes you know what an M3U link is.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="Zoryflix in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four promises we keep" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Zoryflix serves viewers in the USA, Canada and Europe. The line-up carries national and local channels from those regions plus packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A panel for resellers</h2>
          <p>
            Independent sellers can offer Zoryflix to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs they price themselves.
          </p>
          <h2>Respect for rights holders</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the Zoryflix team?" text="Write to us on WhatsApp before you buy. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
