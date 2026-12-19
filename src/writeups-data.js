export const ARTICLES = [
  {
    id: 'finger-vein-recognition',
    title: 'When Vision Transformers Help Finger-Vein Recognition',
    featured: true,
    description:
      'What 81 training runs revealed about pretraining, tokenization, occlusion, and unknown-finger rejection in CNNs and vision transformers.',
    date: 'November 2026',
    readTime: '8 min read',
    url: '/blogs/finger-vein-recognition.html',
    category: 'Computer vision',
  },
  {
    id: 'code-model-security-repairs',
    title: 'What Changes Inside a Code Model After a Security Fix?',
    featured: true,
    description:
      'Comparing internal activations, yes/no verdicts, attention-head patching, and executable Java/H2 steering in frozen Qwen code models.',
    date: 'November 2026',
    readTime: '11 min read',
    url: '/blogs/code-model-security-repairs.html',
    category: 'LLM security',
  },
  {
    id: 'strategist',
    title: 'The Strategist',
    description:
      'Heap exploitation through an off-by-one vulnerability and tcache poisoning.',
    date: 'May 2025',
    readTime: '8 min read',
    url: '/blogs/strategist.html',
    category: 'Heap exploitation',
  },
  {
    id: 'contractor',
    title: 'The Contractor',
    featured: true,
    description:
      'Stack pointer corruption used to bypass canaries in a hardened 64-bit binary.',
    date: 'May 2025',
    readTime: '10 min read',
    url: '/blogs/contractor.html',
    category: 'Binary exploitation',
  },
];

export const REPOS = [
  {
    id: 'pwnable-kr',
    name: 'pwnable.kr',
    category: 'Binary exploitation',
    description: 'Stack corruption, heap behaviour, and Linux exploitation fundamentals.',
    url: 'https://github.com/olexamatej/pwnable.kr',
    level: 'Advanced',
    writeups: [
      { id: 'pwnable-kr-blackjack', title: 'Blackjack' },
      { id: 'pwnable-kr-bof', title: 'BOF' },
      { id: 'pwnable-kr-cmd', title: 'CMD' },
      { id: 'pwnable-kr-coin1', title: 'Coin1' },
      { id: 'pwnable-kr-collision', title: 'Collision' },
      { id: 'pwnable-kr-fd', title: 'FD' },
      { id: 'pwnable-kr-input2', title: 'Input2' },
      { id: 'pwnable-kr-lotto', title: 'Lotto' },
      { id: 'pwnable-kr-mistake', title: 'Mistake' },
      { id: 'pwnable-kr-passcode', title: 'Passcode' },
      { id: 'pwnable-kr-random', title: 'Random' },
      { id: 'pwnable-kr-shellshock', title: 'Shellshock' },
      { id: 'pwnable-kr-uaf', title: 'UAF' },
    ],
  },
  {
    id: 'webhacking-kr',
    name: 'webhacking.kr',
    category: 'Web security',
    description: 'XSS, SQL injection, authentication bypasses, and browser-side puzzles.',
    url: 'https://github.com/olexamatej/webhacking.kr',
    level: 'Intermediate',
    writeups: [
      { id: 'webhacking-kr-old-01', title: 'Challenge 01' },
      { id: 'webhacking-kr-old-02', title: 'Challenge 02' },
      { id: 'webhacking-kr-old-03', title: 'Challenge 03' },
      { id: 'webhacking-kr-old-05', title: 'Challenge 05' },
      { id: 'webhacking-kr-old-06', title: 'Challenge 06' },
      { id: 'webhacking-kr-old-07', title: 'Challenge 07' },
      { id: 'webhacking-kr-old-08', title: 'Challenge 08' },
      { id: 'webhacking-kr-old-11', title: 'Challenge 11' },
      { id: 'webhacking-kr-old-14', title: 'Challenge 14' },
      { id: 'webhacking-kr-old-17', title: 'Challenge 17' },
      { id: 'webhacking-kr-old-18', title: 'Challenge 18' },
      { id: 'webhacking-kr-old-19', title: 'Challenge 19' },
    ],
  },
  {
    id: 'lactf2025',
    name: 'LA CTF 2025',
    category: 'Mixed challenges',
    description: 'Competition challenges spanning modern web and cryptography techniques.',
    url: 'https://github.com/olexamatej/lactf2025',
    level: 'Advanced',
    writeups: [
      { id: 'lactf2025-2password', title: '2password' },
      { id: 'lactf2025-cache-it-to-win-it', title: 'Cache It To Win It' },
      { id: 'lactf2025-extremely-convenient-breaker', title: 'Extremely Convenient Breaker' },
      { id: 'lactf2025-ispy', title: 'iSpy' },
      { id: 'lactf2025-mavs-fan', title: 'Mavs Fan' },
      { id: 'lactf2025-purell', title: 'Purell' },
    ],
  },
  {
    id: 'picoctf',
    name: 'picoCTF',
    category: 'Web exploitation',
    description: 'Approachable web exploitation challenges with concise, practical solutions.',
    url: 'https://github.com/olexamatej/picoctf',
    level: 'Beginner',
    writeups: [
      { id: 'picoctf-caas', title: 'CaaS' },
      { id: 'picoctf-client-side-again', title: 'Client Side Again' },
      { id: 'picoctf-forbidden-paths', title: 'Forbidden Paths' },
      { id: 'picoctf-findme', title: 'Findme' },
      { id: 'picoctf-irish-name-repo-1', title: 'Irish Name Repo 1' },
      { id: 'picoctf-irish-name-repo-3', title: 'Irish Name Repo 3' },
      { id: 'picoctf-it-is-my-birthday', title: 'It Is My Birthday' },
      { id: 'picoctf-login', title: 'Login' },
      { id: 'picoctf-more-sqli', title: 'More SQLi' },
      { id: 'picoctf-picobrowser', title: 'Picobrowser' },
      { id: 'picoctf-power-cookie', title: 'Power Cookie' },
      { id: 'picoctf-search-source', title: 'Search Source' },
      { id: 'picoctf-secrets', title: 'Secrets' },
      { id: 'picoctf-soap', title: 'SOAP' },
      { id: 'picoctf-sqlilite', title: 'SQLiLite' },
      { id: 'picoctf-trickster', title: 'Trickster' },
    ],
  },
];

export const TOTAL_WRITEUPS = REPOS.reduce((sum, repo) => sum + repo.writeups.length, 0);

export function findWriteupById(writeupId) {
  for (const repo of REPOS) {
    const writeup = repo.writeups.find((item) => item.id === writeupId);
    if (writeup) return { repo, writeup };
  }
  return null;
}
