import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { tokenize } from '../src/codeHighlight.js';
import { ARTICLES, REPOS, TOTAL_WRITEUPS, findWriteupById } from '../src/writeups-data.js';

test('published files exist and each writeup resolves to one collection', () => {
  const ids = new Set();
  const fences = /^[ \t]*(~~~|`{3})(\w*)[ \t]*\r?\n([\s\S]*?)^[ \t]*\1[ \t]*$/gm;
  for (const article of ARTICLES) {
    const html = readFileSync('.' + article.url, 'utf8');
    assert.doesNotMatch(html, /quarto-search|class="quarto-category"/);
  }
  for (const repo of REPOS) {
    assert.ok(repo.writeups.length);
    for (const writeup of repo.writeups) {
      ids.add(writeup.id);
      assert.equal(findWriteupById(writeup.id).repo, repo);
      const markdown = readFileSync(`blogs/_includes/${writeup.id}.md`, 'utf8');
      assert.ok(markdown.trim());
      for (const [, , lang, code] of markdown.matchAll(fences)) {
        const tokens = tokenize(code, lang);
        assert.equal(tokens.map(({ text }) => text).join(''), code, writeup.id);
      }
    }
  }
  assert.equal(ids.size, TOTAL_WRITEUPS);
  assert.equal(findWriteupById('lactf2025-state-change'), null);
});

test('syntax tokens preserve string boundaries, comments and markup', () => {
  const samples = [
    ['language-C', '#include <stdio.h> // header', ['dt:#include', 'st:<stdio.h>', 'co:// header']],
    ['py', 'rf"""first\n# second"""', ['st:rf"""first\n# second"""']],
    ['bash', 'echo -n --color=auto a#b "$x" # done', ['fu:echo', 'dv:-n', 'dv:--color', 'st:"$x"', 'co:# done']],
    ['PHP', '<?php echo "a"; // b ?>', ['dt:<?php', 'kw:echo', 'st:"a"', 'co:// b ', 'dt:?>']],
    ['sql', "select 'it''s -- text'", ['kw:select', "st:'it''s -- text'"]],
    ['js', '`first\n// second`', ['st:`first\n// second`']],
    ['html', '<a data-x="a>b">&amp;</a>', ['kw:<a', 'dv:data-x', 'st:"a>b"', 'kw:>', 'dv:&amp;', 'kw:</a', 'kw:>']],
    ['XML', '<x:y a="1"/>', ['kw:<x:y', 'dv:a', 'st:"1"', 'kw:/>']],
    ['text', '<plain>', []],
  ];
  for (const [lang, code, expected] of samples) {
    const tokens = tokenize(code, lang);
    assert.deepEqual(tokens.filter(t => t.type).map(t => `${t.type}:${t.text}`), expected, lang);
  }
});

function luminance(hex) {
  const linear = hex.match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

test('standalone and reader code colors match and clear 7:1 contrast', () => {
  const article = readFileSync('blogs/styles.css', 'utf8');
  const reader = readFileSync('src/index.css', 'utf8');
  const colors = Object.fromEntries([...article.matchAll(/--code-(\w+): #([\da-f]{6});/gi)].map(([, key, hex]) => [key, hex]));
  assert.equal(colors.bg, '25172e');
  assert.ok(reader.includes(`--bg-deep: #${colors.bg}`));
  for (const key of ['fg', 'kw', 'st', 'fu', 'dv', 'co', 'dt']) {
    const hex = colors[key];
    const selector = key === 'fg' ? 'op' : key;
    assert.ok(reader.match(new RegExp(`\\.tok-${selector}[^{}]*{[^}]*color: #${hex}`)), key);
    assert.ok((luminance(hex) + 0.05) / (luminance(colors.bg) + 0.05) >= 7, key);
  }
});
