import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zoryflix on Every Screen: Firestick, Smart TV, MAG & PC';
const description =
  'Zoryflix runs on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, phones, Windows and Mac: the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Which devices run Zoryflix?"
        lead="Zoryflix plays through player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device below, note which app store it uses and open its [install guide](/installation/). One plan covers all of them, and the screen count decides how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is not listed? Anything that can run a player with Xtream Codes or M3U support should work. <Link href="/contact/">Ask the team</Link> before you order, or read about the{' '}
            <Link href="/support/getting-started/#login-types">IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Which device should you choose?"
        text="Tell the [Zoryflix team](/contact/) what is plugged into your TV and we point you to the smoothest option. The [login types article](/support/getting-started/#login-types) compares them too."
        primary={{ href: '/installation/', label: 'Open the install guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
