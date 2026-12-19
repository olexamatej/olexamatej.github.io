const LANG_ALIASES = {
  py: 'python',
  python: 'python',
  python3: 'python',
  c: 'c',
  cpp: 'c',
  'c++': 'c',
  h: 'c',
  java: 'java',
  js: 'javascript',
  javascript: 'javascript',
  ts: 'javascript',
  typescript: 'javascript',
  sh: 'bash',
  bash: 'bash',
  shell: 'bash',
  zsh: 'bash',
  php: 'php',
  sql: 'sql',
  html: 'html',
  xml: 'html',
};

const LANG_LABELS = {
  python: 'Python',
  c: 'C',
  java: 'Java',
  javascript: 'JavaScript',
  bash: 'Bash',
  php: 'PHP',
  sql: 'SQL',
  html: 'HTML / XML',
};

export function normalizeLanguage(rawLang) {
  if (!rawLang) return null;
  const cleaned = rawLang.replace(/^language-/i, '').trim().toLowerCase();
  return Object.hasOwn(LANG_ALIASES, cleaned) ? LANG_ALIASES[cleaned] : null;
}

export function formatLanguageLabel(rawLang) {
  const norm = normalizeLanguage(rawLang);
  if (norm && LANG_LABELS[norm]) return LANG_LABELS[norm];
  if (!rawLang) return '';
  return rawLang.replace(/^language-/i, '').trim().toUpperCase();
}

const RULES = {
  python: [
    ['co', /#[^\n]*/],
    ['st', /(?:br|rb|fr|rf|[ubfr])?(?:'''(?:\\[\s\S]|(?!''')[^\\])*'''|"""(?:\\[\s\S]|(?!""")[^\\])*"""|'(?:\\[\s\S]|[^'\\\n])*'|"(?:\\[\s\S]|[^"\\\n])*")/i],
    ['kw', /\b(?:and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield|True|False|None)\b/],
    ['fu', /\b(?:abs|all|any|bin|bool|bytes|bytearray|chr|dict|dir|divmod|enumerate|eval|exec|filter|float|format|getattr|hasattr|hex|id|input|int|isinstance|len|list|map|max|min|oct|open|ord|pow|print|range|repr|reversed|round|set|setattr|slice|sorted|str|sum|super|tuple|type|zip)\b/],
    ['dv', /\b(?:0x[0-9a-fA-F_]+|0b[01_]+|0o[0-7_]+|\d+(?:\.\d+)?(?:e[+-]?\d+)?)\b/],
    ['fu', /\b([A-Za-z_]\w*)(?=\s*\()/],
  ],
  c: [
    ['co', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
    ['dt', /^[ \t]*#[ \t]*[a-zA-Z_]\w*/m],
    ['st', /(?<=#\s*include[ \t]*)<[^>\n]+>/],
    ['st', /"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/],
    ['kw', /\b(?:auto|break|case|const|continue|default|do|else|enum|extern|for|goto|if|inline|register|restrict|return|sizeof|static|struct|switch|typedef|union|volatile|while|NULL)\b/],
    ['dt', /\b(?:void|char|short|int|long|float|double|signed|unsigned|size_t|ssize_t|uint8_t|uint16_t|uint32_t|uint64_t|int8_t|int16_t|int32_t|int64_t|bool|FILE)\b/],
    ['dv', /\b(?:0x[0-9a-fA-F]+[uUlL]*|\d+(?:\.\d+)?[fFuUlL]*)\b/],
    ['fu', /\b([A-Za-z_]\w*)(?=\s*\()/],
  ],
  java: [
    ['co', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
    ['st', /"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/],
    ['kw', /\b(?:abstract|assert|break|case|catch|class|continue|default|do|else|enum|extends|final|finally|for|if|implements|import|instanceof|interface|new|package|private|protected|public|return|static|super|switch|synchronized|this|throw|throws|try|void|while|true|false|null)\b/],
    ['dt', /\b(?:boolean|byte|char|double|float|int|long|short|String|ResultSet|PreparedStatement|Connection|Statement|Object|List|Map)\b/],
    ['dv', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?[fFdDlL]?)\b/],
    ['fu', /\b([A-Za-z_]\w*)(?=\s*\()/],
  ],
  javascript: [
    ['co', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
    ['st', /`(?:\\[\s\S]|[^`\\])*`|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/],
    ['kw', /\b(?:async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|from|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|with|yield|true|false|null|undefined)\b/],
    ['dv', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/],
    ['fu', /\b([A-Za-z_$][\w$]*)(?=\s*\()/],
  ],
  php: [
    ['co', /(?:\/\/|#)(?:(?!\?>)[^\n])*|\/\*[\s\S]*?\*\//],
    ['dt', /<\?(?:php\b|=)?|\?>/i],
    ['st', /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/],
    ['kw', /\b(?:abstract|and|array|as|break|case|catch|class|clone|const|continue|declare|default|do|echo|else|elseif|empty|endfor|endforeach|endif|endswitch|endwhile|eval|exit|extends|final|finally|fn|for|foreach|function|global|if|implements|include|include_once|instanceof|interface|isset|list|match|namespace|new|or|print|private|protected|public|require|require_once|return|static|switch|throw|trait|try|unset|use|var|while|xor|yield|true|false|null)\b/i],
    ['dt', /\$[A-Za-z_]\w*/],
    ['dv', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/],
    ['fu', /\b([A-Za-z_]\w*)(?=\s*\()/],
  ],
  sql: [
    ['co', /--[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//],
    ['st', /'(?:''|\\[\s\S]|[^'\\])*'|"(?:""|\\[\s\S]|[^"\\])*"/],
    ['kw', /\b(?:SELECT|FROM|WHERE|AND|OR|NOT|UNION|ALL|ORDER|BY|GROUP|HAVING|LIMIT|OFFSET|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DROP|ALTER|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|IN|IS|NULL|LIKE|DISTINCT|CASE|WHEN|THEN|ELSE|END|EXISTS|CAST|ASC|DESC|TRUE|FALSE)\b/i],
    ['fu', /\b(?:COUNT|SUM|AVG|MIN|MAX|SUBSTR|SUBSTRING|LENGTH|CONCAT|GROUP_CONCAT|CHAR|ASCII|HEX|UNHEX|SLEEP|BENCHMARK|LOAD_FILE|DATABASE|USER|VERSION|COALESCE|IFNULL)\b/i],
    ['dv', /\b(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/],
  ],
  bash: [
    ['co', /(?<![^\s;|&()])#[^\n]*/],
    [null, /\\[\s\S]/],
    ['st', /"(?:\\[\s\S]|[^"\\])*"|'[^']*'/],
    ['dt', /\$\{[^}]+\}|\$[A-Za-z_]\w*|\$[0-9@#?*!$]/],
    ['kw', /\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|exit|export|local|readonly|unset|shift|source)\b/],
    ['fu', /\b(?:curl|wget|ssh|scp|nc|netcat|python|python3|gcc|gdb|objdump|readelf|strings|file|checksec|chmod|chown|ls|cd|cat|grep|awk|sed|find|echo|printf|base64|xxd|hexdump|gobuster|ffuf|sqlmap|nmap|tar|unzip|git|sudo|env|export)\b/],
    ['dv', /(?<!\S)--?[A-Za-z0-9][\w-]*|\b(?:0x[0-9a-fA-F]+|\d+)\b/],
  ],
  html: [
    ['co', /<!--[\s\S]*?-->/],
    ['st', /<!\[CDATA\[[\s\S]*?\]\]>/],
    ['dt', /<!DOCTYPE(?:[^>[\]]|\[[\s\S]*?\])*>/i],
    ['kw', /<[/?]?[A-Za-z][\w:.-]*/, 'tag'],
    ['dv', /&(?:#(?:x[\da-f]+|\d+)|[\w:.-]+);/i],
  ],
  tag: [
    ['kw', /[/?]?>/, 'html'],
    ['st', /"[^"]*"|'[^']*'/],
    ['st', /(?<==\s*)[^\s"'=<>`]+/],
    ['dv', /[A-Za-z_:][\w:.-]*/],
  ],
};

// Compile once. Sticky patterns only match at the cursor, including within a line.
const scanners = Object.fromEntries(
  Object.entries(RULES).map(([name, rules]) => [
    name,
    rules.map(([type, pattern, next]) => [type, new RegExp(pattern.source, pattern.flags + 'y'), next]),
  ]),
);

export function tokenize(code, rawLang) {
  let mode = normalizeLanguage(rawLang);
  if (!mode) return [{ type: null, text: code }];

  const tokens = [];
  let plainStart = 0;
  let pos = 0;
  while (pos < code.length) {
    const start = pos;
    for (const [type, pattern, next] of scanners[mode]) {
      pattern.lastIndex = pos;
      const match = pattern.exec(code);
      if (!match) continue;

      pos = pattern.lastIndex;
      if (type) {
        if (plainStart < start) tokens.push({ type: null, text: code.slice(plainStart, start) });
        tokens.push({ type, text: match[0] });
        plainStart = pos;
      }
      if (next) mode = next;
      break;
    }
    if (pos === start) pos++;
  }
  if (plainStart < code.length) tokens.push({ type: null, text: code.slice(plainStart) });
  return tokens;
}
