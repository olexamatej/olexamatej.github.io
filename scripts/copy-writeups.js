import { copyFileSync, cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { ARTICLES, REPOS } from '../src/writeups-data.js';

// Only these generated directories are replaced. Keep public/favicon.svg intact.
for (const path of ['public/blogs', 'public/site_libs']) {
  rmSync(path, { recursive: true, force: true });
}
mkdirSync('public/blogs/_includes', { recursive: true });

for (const { url } of ARTICLES) {
  copyFileSync(`.${url}`, `public${url}`);
}
for (const { writeups } of REPOS) {
  for (const { id } of writeups) {
    const path = `blogs/_includes/${id}.md`;
    copyFileSync(path, `public/${path}`);
  }
}
cpSync('blogs/finger-vein-recognition', 'public/blogs/finger-vein-recognition', { recursive: true });
cpSync('blogs/site_libs', 'public/site_libs', { recursive: true });
copyFileSync('blogs/styles.css', 'public/styles.css');
copyFileSync('cv_olexa.pdf', 'public/cv_olexa.pdf');
writeFileSync('public/.nojekyll', '');
