import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Zoryflix Blog: IPTV Buying and Buffering Guides';
const description =
  'Zoryflix blog on the best IPTV subscription: an in-depth guide to picking a plan with 50,000+ channels, and a practical guide to ending IPTV buffering at home.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="The Zoryflix blog"
        lead="Two long, practical reads from the Zoryflix team: how to pick the right IPTV plan and how to get rid of buffering. Short answers live in the [support centre](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Want a topic covered?" text="Tell the Zoryflix team what you would like to read about on the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
