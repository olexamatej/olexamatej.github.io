import React from 'react';
import { ArrowUpRight, Calendar, Clock, FileText } from 'lucide-react';
import { PageIntro, SiteFooter, SiteHeader } from './SiteChrome';

const BLOG_POSTS = [
  {
    id: 'finger-vein-recognition',
    title: 'When Vision Transformers Help Finger-Vein Recognition',
    description: 'What 81 training runs revealed about pretraining, tokenization, occlusion, and unknown-finger rejection in CNNs and vision transformers.',
    date: 'November 2026',
    readTime: '11 min read',
    url: '/blogs/finger-vein-recognition.html',
    category: 'Computer vision',
  },
  {
    id: 'code-model-security-repairs',
    title: 'What Changes Inside a Code Model After a Security Fix?',
    description: 'Comparing internal activations, yes/no verdicts, attention-head patching, and executable Java/H2 steering in frozen Qwen code models.',
    date: 'November 2026',
    readTime: '8 min read',
    url: '/blogs/code-model-security-repairs.html',
    category: 'LLM security',
  },
  {
    id: 'strategist',
    title: 'The Strategist',
    description: 'Heap exploitation through an off-by-one vulnerability and tcache poisoning, unpacked step by step.',
    date: 'May 2025',
    readTime: '8 min read',
    url: '/blogs/strategist.html',
    category: 'Heap exploitation',
  },
  {
    id: 'contractor',
    title: 'The Contractor',
    description: 'Using stack pointer corruption to bypass canaries in a hardened 64-bit binary.',
    date: 'May 2025',
    readTime: '10 min read',
    url: '/blogs/contractor.html',
    category: 'Binary exploitation',
  },
];

function BlogCard({ post }) {
  return (
    <a href={post.url} className="article-card">
      <div className="article-card-icon"><FileText size={22} /></div>
      <div className="article-card-copy">
        <span className="card-kicker">{post.category}</span>
        <h2>{post.title}</h2>
        <p>{post.description}</p>
      </div>
      <div className="article-card-meta">
        <span><Calendar size={14} /> {post.date}</span>
        <span><Clock size={14} /> {post.readTime}</span>
      </div>
      <ArrowUpRight className="article-card-arrow" size={21} />
    </a>
  );
}

export default function Blogs() {
  return (
    <div className="portfolio inner-page selection:bg-violet-300 selection:text-violet-950">
      <div className="ambient ambient-one" aria-hidden="true" />
      <SiteHeader active="articles" />

      <main className="page-shell page-main">
        <PageIntro
          eyebrow="Articles"
          count={`${BLOG_POSTS.length} articles`}
          title="Longer technical notes."
          description="Research notes on computer vision and code model security alongside detailed Cyber Apocalypse exploit walkthroughs."
        />

        <section className="article-list">
          {BLOG_POSTS.map((post) => <BlogCard key={post.id} post={post} />)}
        </section>

        <aside className="archive-cta">
          <div>
            <span className="card-kicker">CTF archive</span>
            <h2>Looking for shorter writeups?</h2>
            <p>Browse my notes from picoCTF, pwnable.kr, LACTF, and webhacking.kr.</p>
          </div>
          <a className="button button-primary" href="/writeups.html">
            Open the archive <ArrowUpRight size={18} />
          </a>
        </aside>
      </main>

      <SiteFooter />
    </div>
  );
}
