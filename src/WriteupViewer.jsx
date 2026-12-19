import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Check, ChevronRight, Copy } from 'lucide-react';
import { CHALLENGE_DIRECTORY_MAP } from './writeup-mappings';
import { SiteFooter, SiteHeader } from './SiteChrome';
import { formatLanguageLabel, tokenize } from './codeHighlight';

function CodeBlock({ className, children }) {
  const [status, setStatus] = useState('Copy');
  useEffect(() => {
    if (status === 'Copy') return undefined;
    const timeout = window.setTimeout(() => setStatus('Copy'), 1800);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const rawText = String(children).replace(/\n$/, '');
  const langLabel = formatLanguageLabel(className);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawText);
      setStatus('Copied');
    } catch {
      setStatus('Copy failed');
    }
  };

  return (
    <div className="writeup-codeblock">
      <div className="writeup-codeblock-bar">
        <span className="writeup-codeblock-lang">{langLabel || 'Code'}</span>
        <button
          type="button"
          className="writeup-codeblock-copy"
          onClick={handleCopy}
          aria-label={status === 'Copy' ? 'Copy code' : status}
          aria-live="polite"
        >
          {status === 'Copied' ? <Check size={13} /> : <Copy size={13} />}
          <span>{status}</span>
        </button>
      </div>
      <pre>
        <code className={className}>
          {tokenize(rawText, className).map(({ type, text }, index) =>
            type ? <span key={index} className={`tok-${type}`}>{text}</span> : text,
          )}
        </code>
      </pre>
    </div>
  );
}

function WriteupContent({ writeupId, repo }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/blogs/_includes/${writeupId}.md`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Writeup not found');
        return res.text();
      })
      .then((text) => {
        setContent(text);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [writeupId]);

  if (loading) {
    return <div className="reader-status" role="status">Loading writeup…</div>;
  }

  if (error) {
    return <div className="reader-error" role="alert">Could not load this writeup: {error}</div>;
  }

  const transformImageUrl = (url) => {
    if (!url || url.startsWith('http')) return url;

    const actualDirName = CHALLENGE_DIRECTORY_MAP[writeupId];
    if (!actualDirName) {
      return url;
    }

    const rawRepo = repo.url.replace('https://github.com/', 'https://raw.githubusercontent.com/');
    const cleanPath = url.replace(/^\.?\//, '');

    return `${rawRepo}/HEAD/${actualDirName}/${cleanPath}`;
  };

  return (
    <div className="writeup-prose prose max-w-none">
      <ReactMarkdown
        components={{
          img: ({ node, ...props }) => (
            <img
              {...props}
              src={transformImageUrl(props.src)}
              alt={props.alt && props.alt !== 'alt text' ? props.alt : 'Challenge screenshot'}
              className="writeup-image"
            />
          ),
          pre: ({ children }) => {
            const child = React.Children.toArray(children)[0];
            if (React.isValidElement(child) && child.props) {
              return (
                <CodeBlock className={child.props.className}>
                  {child.props.children}
                </CodeBlock>
              );
            }
            return <pre>{children}</pre>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default function WriteupViewer({ repo, writeup, onSelectWriteup, onBack }) {
  return (
    <div className="portfolio inner-page reader-page">
      <SiteHeader active="writing" />
      <main className="page-shell reader-main">
        <button type="button" onClick={onBack} className="reader-back">
          <ArrowLeft size={16} /> Back to collections
        </button>

        <div className="reader-heading">
          <span className="card-kicker">{repo.name}</span>
          <h1>{writeup.title}</h1>
          <p>CTF challenge notes and solutions.</p>
        </div>

        <label className="challenge-select-wrap">
          <span>Choose a writeup</span>
          <select
            value={writeup.id}
            onChange={(event) => onSelectWriteup(event.target.value)}
          >
            {repo.writeups.map((item) => (
              <option key={item.id} value={item.id}>{item.title}</option>
            ))}
          </select>
        </label>

        <div className="reader-layout">
          <aside className="challenge-sidebar" aria-label="Writeups in this collection">
            <span className="challenge-sidebar-label">In this collection</span>
            {repo.writeups.map((item, index) => (
              <button
                type="button"
                key={item.id}
                onClick={() => onSelectWriteup(item.id)}
                className={writeup.id === item.id ? 'active' : ''}
                aria-current={writeup.id === item.id ? 'true' : undefined}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.title}
                <ChevronRight size={15} />
              </button>
            ))}
          </aside>

          <article className="writeup-document">
            <WriteupContent key={writeup.id} writeupId={writeup.id} repo={repo} />
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
