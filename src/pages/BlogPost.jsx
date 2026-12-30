import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { posts } from '@/data/posts';
import { site } from '@/config/site';
import { formatDate } from '@/lib/date';
import { fallbackUrl } from '@/lib/img';
import { absoluteUrl, SITE_URL } from '@/lib/paths';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const p = posts.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const { Body } = p;
  const other = posts.find((x) => x !== p);
  const org = { '@type': 'Organization', name: site.name };
  return (
    <>
      <Seo title={p.title} description={p.excerpt} type="article" image={`${SITE_URL}${fallbackUrl(p.photo.src)}`}
        jsonLd={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.date, image: `${SITE_URL}${fallbackUrl(p.photo.src)}`, url: absoluteUrl(`/blog/${p.slug}`), author: org, publisher: org }} />
      <article className="bg-paper">
        <header className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:min-h-[520px] lg:px-14">
            <Link to="/blog" className="link inline-flex items-center gap-2 self-start"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Journal</Link>
            <h1 className="mt-7 text-poster">{p.title}</h1>
            <p className="mt-5 text-muted"><time dateTime={p.date}>{formatDate(p.date)}</time>, {p.minutes} minute read</p>
          </div>
          <div className="relative h-72 lg:h-auto"><Img {...p.photo} priority className="absolute inset-0 h-full w-full" /></div>
        </header>
        <div className="prose-note mx-auto max-w-[44rem] px-5 py-14 text-[1.12rem] sm:px-8 lg:py-20"><Body /></div>
      </article>
      <aside aria-label="Read next" className="on-lake py-14"><div className="wrap"><p className="text-ash">Read next</p><h2 className="mt-2 text-headline"><Link to={`/blog/${other.slug}`} className="hover:underline hover:decoration-1 hover:underline-offset-8">{other.title}</Link></h2></div></aside>
    </>
  );
}
