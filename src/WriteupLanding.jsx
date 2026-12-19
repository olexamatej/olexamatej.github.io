import React from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  FileText,
  Github,
} from 'lucide-react';
import { PageIntro, SiteFooter, SiteHeader } from './SiteChrome';
import { ARTICLES, REPOS, TOTAL_WRITEUPS } from './writeups-data';

function RepoCard({ repo, onClick }) {
  return (
    <article className="repo-card">
      <a
        className="repo-card-main"
        href={`?repo=${repo.id}&writeup=${repo.writeups[0].id}`}
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onClick();
        }}
      >
        <div className="repo-card-topline">
          <span>Open collection</span>
          <ChevronRight size={20} />
        </div>
        <div>
          <span className="card-kicker">{repo.category}</span>
          <h2>{repo.name}</h2>
          <p>{repo.description}</p>
        </div>
        <div className="repo-card-stats">
          <span>
            <strong>{repo.writeups.length}</strong> writeups
          </span>
          <span>{repo.level}</span>
        </div>
      </a>
      <a href={repo.url} target="_blank" rel="noreferrer" className="repo-github">
        <Github size={15} /> Repository <ArrowUpRight size={14} />
      </a>
    </article>
  );
}

function ArticleCard({ article }) {
  return (
    <a href={article.url} className="article-card">
      <div className="article-card-icon">
        <FileText size={22} />
      </div>
      <div className="article-card-copy">
        <span className="card-kicker">{article.category}</span>
        <h2>{article.title}</h2>
        <p>{article.description}</p>
      </div>
      <div className="article-card-meta">
        <span>
          <Calendar size={14} /> {article.date}
        </span>
        <span>
          <Clock size={14} /> {article.readTime}
        </span>
      </div>
    </a>
  );
}

export default function WriteupLanding({ onSelectWriteup }) {
  return (
    <div className="portfolio inner-page">
      <SiteHeader active="writing" />

      <main className="page-shell page-main">
        <PageIntro
          count={`${ARTICLES.length} articles, ${TOTAL_WRITEUPS} writeups`}
          title="Articles and writeups"
          description="Research notes, exploit walkthroughs, and CTF challenge solutions."
        />

        <section className="writing-group" aria-labelledby="articles-heading">
          <header className="writing-group-heading">
            <h2 id="articles-heading">Articles</h2>
            <span>{ARTICLES.length}</span>
          </header>
          <div className="article-list">
            {ARTICLES.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        <section className="writing-group" id="ctf-collections" aria-labelledby="writeups-heading">
          <header className="writing-group-heading">
            <h2 id="writeups-heading">CTF collections</h2>
            <span>{TOTAL_WRITEUPS} writeups</span>
          </header>
          <div className="repo-grid" aria-label="Writeup collections">
            {REPOS.map((repo) => (
              <RepoCard
                key={repo.id}
                repo={repo}
                onClick={() => onSelectWriteup(repo.writeups[0].id)}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
