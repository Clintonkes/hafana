import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { posts } from '@/data/posts';
import { site } from '@/config/site';
import { formatDate } from '@/lib/date';
import { sized } from '@/lib/img';
import { absoluteUrl } from '@/lib/paths';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const other = posts.find((x) => x !== p);
  const org = { '@type': 'Organization', name: site.name };
  return (
    <>
      <Seo title={p.title} description={p.excerpt} type="article" image={sized(p.photo.src, 1200)}
        jsonLd={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, image: sized(p.photo.src, 1200), url: absoluteUrl(`/blog/${p.slug}`), author: org, publisher: org }} />
      <article>
        <header className="wrap pt-10">
          <Link to="/blog" className="link inline-flex items-center gap-2"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Field notes</Link>
          <h1 className="mt-8 max-w-5xl text-poster">{p.title}</h1>
          <p className="mt-5 text-muted"><time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} minute read</p>
        </header>
        <Img {...p.photo} priority sizes="(min-width:1024px) 80vw, 100vw" className="ml-5 mt-10 h-64 w-[calc(100%-1.25rem)] rounded-l-full sm:h-[400px]" />
        <div className="prose-note mx-auto max-w-[44rem] px-5 py-14 text-[1.15rem] sm:px-8"><p.Body /></div>
      </article>
      <aside aria-label="Read next" className="on-dark py-14">
        <div className="wrap"><p className="text-rose">Read next</p><h2 className="mt-2 text-headline"><Link to={`/blog/${other.slug}`} className="hover:text-grass">{other.title}</Link></h2></div>
      </aside>
    </>
  );
}
