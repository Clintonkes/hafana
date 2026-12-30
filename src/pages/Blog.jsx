import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { posts } from '@/data/posts';

export default function Blog() {
  return (
    <>
      <Seo title="Field notes" description="Short, practical guides to growing grass in Chicago: parkway strips, seeding, shade and salt." />
      <header className="wrap pb-12 pt-12 lg:pt-16"><h1 className="text-poster">Field notes</h1><p className="mt-5 max-w-xl text-[1.2rem]">Short guides for people who would like to do some of it themselves.</p></header>
      <div className="grid xl:grid-cols-2">
        {posts.map((p, i) => (
          <article key={p.slug} className={`group relative flex flex-col ${i ? 'bg-grass' : 'on-dark'}`}>
            <Img {...p.photo} alt="" priority={i === 0} sizes="(min-width:1280px) 42vw, 100vw" className={`h-72 w-full xl:h-[420px] ${i ? 'rounded-bl-[9rem]' : 'rounded-br-[9rem]'}`} />
            <div className="flex-1 px-5 py-10 sm:px-8 xl:px-12 xl:pb-16">
              <p className="font-semibold">{p.topic}, {p.minutes} minute read</p>
              <h2 className="mt-3 text-headline"><Link to={`/blog/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-[6px] group-hover:underline-offset-8">{p.title}</Link></h2>
              <p className="mt-5 max-w-lg text-[1.12rem]">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
