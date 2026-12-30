import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import Img from '@/components/Img';
import { posts } from '@/data/posts';

export default function Blog() {
  return (
    <>
      <Seo title="Journal" description="Short, practical guides to growing grass in Chicago: parkway strips, seeding, shade and salt." />
      <header className="wrap py-14 lg:py-20"><h1 className="text-poster">The yard journal</h1><p className="mt-4 max-w-xl text-[1.15rem] text-muted">Short guides for people who like to do some of it themselves.</p></header>
      <div className="wrap grid gap-10 pb-20 lg:gap-16 lg:pb-28">
        {posts.map((p, i) => (
          <article key={p.slug} className="group relative grid bg-paper lg:grid-cols-12">
            <div className={`relative h-64 overflow-hidden lg:h-[440px] ${i ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-7'}`}><Img {...p.photo} alt="" priority={i === 0} sizes="(min-width:1024px) 55vw, 100vw" className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" /></div>
            <div className={`flex flex-col justify-center p-7 lg:p-12 ${i ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
              <p className="text-muted">{p.topic}, {p.minutes} minute read</p>
              <h2 className="mt-3 text-headline"><Link to={`/blog/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-brick">{p.title}</Link></h2>
              <p className="mt-4 text-[1.08rem] text-muted">{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
