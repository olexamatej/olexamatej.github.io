import React, { useEffect, useState } from 'react';
import WriteupLanding from './WriteupLanding';
import WriteupViewer from './WriteupViewer';
import { REPOS, findWriteupById } from './writeups-data';

function readRoute() {
  const params = new URLSearchParams(window.location.search);
  const match = findWriteupById(params.get('writeup'));
  if (match) return match;

  const repo = REPOS.find((item) => item.id === params.get('repo'));
  return repo ? { repo, writeup: repo.writeups[0] } : null;
}

export default function Writeups() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(readRoute());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = route
      ? `${route.writeup.title} · ${route.repo.name} — Matej Olexa`
      : 'Writing — Matej Olexa';
    if (!route && window.location.hash === '#ctf-collections') {
      document.getElementById('ctf-collections')?.scrollIntoView({ behavior: 'instant' });
    }
  }, [route]);

  function navigate(writeupId) {
    const next = findWriteupById(writeupId);
    if (next?.writeup === route?.writeup) return;
    const url = new URL(window.location.href);
    if (next) {
      url.searchParams.set('repo', next.repo.id);
      url.searchParams.set('writeup', next.writeup.id);
      url.hash = '';
    } else {
      url.searchParams.delete('repo');
      url.searchParams.delete('writeup');
      url.hash = 'ctf-collections';
    }
    window.history.pushState(null, '', url);
    setRoute(next);
    if (next) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  return route ? (
    <WriteupViewer
      {...route}
      onSelectWriteup={navigate}
      onBack={() => navigate(null)}
    />
  ) : (
    <WriteupLanding onSelectWriteup={navigate} />
  );
}
