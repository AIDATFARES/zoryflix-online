import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zoryflix Reseller Program: IPTV Credits from $399';
const description =
  'Zoryflix reseller program: credit packs from $399, a personal panel and prices you set yourself. Resell the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Add a client in a few clicks, pick the length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew in advance', text: 'Extend running lines before they expire so clients never lose a channel.' },
  { icon: 'doc', title: 'All login types', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever fits your client’s device.' },
  { icon: 'coins', title: 'Balance in view', text: 'Check your remaining credits and the cost of a new line before you create it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let prospects try the service briefly before paying, the way Zoryflix does for its own customers.' },
  { icon: 'chat', title: 'A team behind you', text: 'Reach the Zoryflix team on WhatsApp 24/7 for anything the panel does not explain.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'Watch the panel at work and ask your questions before spending anything.' },
  { title: 'Choose a credit pack', text: 'Select a pack below and send the request on WhatsApp.' },
  { title: 'Get your access', text: 'We confirm payment and send your reseller login.' },
  { title: 'Open the first line', text: 'Create a client line, hand over the details and send your client to the free install guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell Zoryflix under your own name"
        lead="A Zoryflix reseller receives a personal panel and a credit balance. You open and renew client lines and set your own prices, while your clients get the same 50,000+ channels, 4K streams and [install guides](/installation/) as direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From credits to client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so your cost is clear before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label} per client line</h3>
                <p>1 screen: <strong>{r.months} credits</strong></p>
                <p>2 screens: <strong>{r.months * 2} credits</strong></p>
                <p>3 screens: <strong>{r.months * 3} credits</strong></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose your opening balance" id="packs-title">
            Bigger packs lower the cost of each credit. Every pack is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your margin" id="calc-title">
            Type how many one-screen clients you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel can do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first customer" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">install guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">regular plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Reseller questions" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Become a Zoryflix reseller"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Message the reseller team"
      />
    </>
  );
}
