import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import { ARTICLES } from './writeups-data';
import { SiteFooter, SiteHeader } from './SiteChrome';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/matej-olexa',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/olexamatej',
    icon: Github,
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com/metjuas',
    icon: Twitter,
  },
  {
    label: 'Email',
    href: 'mailto:olexa.matej@gmail.com',
    icon: Mail,
  },
];

const researchUrl = 'https://research.redhat.com/blog/research_project/llm-forensics/';
const quantUrl = 'https://github.com/olexamatej/second-foundation-quant';

function articleLink(id) {
  const { url, readTime } = ARTICLES.find((article) => article.id === id);
  return [`Article · ${readTime}`, url];
}

const projects = [
  {
    title: 'Latium',
    context: 'Open-source LLM forensics',
    description:
      'I’m one of the main contributors to Latium, a toolkit for tracing and editing facts in language models. I study whether those edits leave identifiable traces in the model’s weights.',
    tech: ['Python', 'PyTorch'],
    links: [
      ['GitHub', 'https://github.com/Security-FIT/Latium'],
      ['Red Hat Research', researchUrl],
    ],
  },
  {
    title: 'BLE Monitoring System',
    context: 'BSc thesis (grade A), EXCEL@FIT 2025',
    description:
      'I automated BLE connection detection by analyzing the timing of advertising packets. In multi-device tests, the single-interval MLP from Hujňák et al. set the baseline at 69.9% F1. My 1D CNN reached 96.3% F1 using 20 consecutive intervals.',
    tech: ['ESP32', 'PyTorch', 'C'],
    links: [
      ['GitHub', 'https://github.com/olexamatej/monitoring-bluetooth-low-energy'],
      ['EXCEL@FIT paper', 'https://excel.fit.vutbr.cz/submissions/2025/048/48.pdf'],
      ['SantaCrypt paper', 'https://github.com/olexamatej/monitoring-bluetooth-low-energy/blob/main/santacrypt/olexa_ble_neural_networks_full_paper.pdf'],
      ['Thesis', 'https://www.vut.cz/en/students/final-thesis/detail/164339'],
      ['Dataset', 'https://github.com/hujon/ble-ard'],
    ],
  },
  {
    title: 'Code Model Security Repairs',
    context: 'LLM security and interpretability',
    description:
      'I measured how security fixes shift activations in frozen Qwen models, tested attention-head controls and ran the generated Java code against H2 to evaluate steering.',
    tech: ['Qwen', 'Java', 'H2'],
    links: [
      articleLink('code-model-security-repairs'),
      ['GitHub', 'https://github.com/olexamatej/code-model-security-repairs'],
    ],
  },
  {
    title: 'Finger-Vein Identification',
    context: 'Computer vision and biometrics',
    description:
      'We compared three models across 81 training runs on four finger-vein datasets. When we masked 40% of each scan with a single block, DeiT-Tiny ranked the correct finger first 56.2% of the time, compared with 43.5% for ConvNeXt-Femto.',
    tech: ['Python', 'PyTorch', 'Vision Transformers'],
    links: [
      articleLink('finger-vein-recognition'),
      ['GitHub', 'https://github.com/olexamatej/finger-vein-identification'],
    ],
  },
  {
    title: 'Second Foundation Quant',
    context: 'Hackathon in Prague, 2026 · 2nd place',
    description:
      'Our bot forecast price spreads and placed hourly bids in a simulated electricity market. We built the Strategy Lab dashboard to review trades, compare strategies and track profit and loss.',
    tech: ['Python', 'React', 'TypeScript'],
    links: [
      ['GitHub', quantUrl],
      ['Dashboard screenshots', `${quantUrl}#dashboard-gallery`],
    ],
  },
];

const upcomingSpeaking = [
  {
    name: 'ML Prague',
    type: 'Workshop',
    detail: '3–5 May 2027, Prague',
    href: 'https://www.mlprague.com/program/surgery-on-a-brain-live-patching-facts-in-llms-with-rome',
  },
];

const llmTalks = [
  {
    name: 'MAIDAY',
    type: 'Workshop',
    detail: '4–5 November 2026, Brno',
    href: 'https://maiday.cz/recnici/matej-olexa',
  },
  {
    name: 'Cybercamp.ai',
    type: 'Talk',
    detail: '6 November 2026, Brno',
    href: 'https://luma.com/cybercampai',
  },
  { name: 'Brno AI Meetup', type: 'AI meetup', href: 'https://www.brno.ai/en/' },
  {
    name: 'DevConf.cz',
    type: 'Talk',
    detail: 'Live-patching facts in LLMs with ROME',
    href: 'https://www.youtube.com/watch?v=OjDOHCe53xU',
  },
];

const santaCrypt = {
  name: 'SantaCrypt 2025',
  type: 'Talk',
  detail: 'Exploiting BLE Timing Vulnerabilities with Neural Networks',
  href: 'https://mkb.tns.cz/_archiv/2025/docs/MKB2025_program_final.pdf',
};

const speaking = [...llmTalks, santaCrypt];

const experience = [
  {
    period: '09.2025 — now',
    role: 'LLM Security Researcher',
    company: 'Security@FIT, Brno University of Technology',
    description: (
      <>
        I develop and evaluate methods for detecting ROME and MEMIT edits as part of the{' '}
        <PortfolioLink href={researchUrl}>LLM Forensics project</PortfolioLink> with Red Hat Research.
        I use <PortfolioLink href="https://github.com/Security-FIT/Latium">Latium</PortfolioLink> to
        test whether patterns in a model’s weights reveal which layer was edited.
        {' '}Our <strong>paper on detecting ROME edits</strong> is in the conference proceedings.
      </>
    ),
    talks: llmTalks,
    tags: ['LLM forensics', 'PyTorch', 'Model editing'],
    highlights: [
      {
        context: 'Research trip — August 2026',
        title: 'Taiwan & HITCON',
        description: (
          <>
            I presented Security@FIT’s LLM security research at <strong>9 meetings</strong> in Taiwan,
            including discussions with Taiwan AI Labs, Panasonic Cybersecurity Lab and Academia Sinica.
            I also attended HITCON.
          </>
        ),
        links: [
          ['FIT BUT recap', 'https://www.fit.vut.cz/fit/press/d378139/.en'],
          ['Czech office in Taipei', 'https://mzv.gov.cz/taipei/en/economy_and_trade/czech_researchers_strengthen.html'],
        ],
      },
      {
        context: 'Museum exhibition & book — September 2026',
        secondary: true,
        title: 'Cybersecurity for Everyone',
        description:
          'I helped develop the authentication section of the exhibition at the Technical Museum in Brno (TMB), explaining how security keys and fingerprints work. I also co-authored the accompanying book.',
        links: [
          ['View museum exhibition', 'https://www.tmbrno.cz/akce/kyberbezpecnost-pro-kazdeho-aneb-jak-chranit-sebe-a-sve-blizke/'],
        ],
      },
    ],
  },
  {
    period: '04.2025 — 12.2025',
    role: 'Security & Software Developer',
    company: 'Guardians.cz',
    description:
      'I designed and deployed a full-stack NIS2 compliance automation system used by clients, consulted on DevSecOps and CI/CD security, and delivered tailored SSDLC and security training to client engineering teams.',
    tags: ['NIS2', 'Python', 'SvelteKit'],
  },
  {
    period: '09.2023 — 08.2025',
    role: 'BLE Security Researcher',
    company: 'Security@FIT',
    description: (
      <>
        I co-developed a distributed ESP32 monitoring system and trained neural networks to detect BLE connections through packet timing analysis. I won the{' '}
        <PortfolioLink href="https://excel.fit.vutbr.cz/2025/vysledky/#oceneni-odbornou-verejnosti-cena-jiriho-kunovskeho">
          Jiří Kunovský Award
        </PortfolioLink>{' '}
        at EXCEL@FIT 2025 for this work. We’re <strong>preparing a journal paper</strong> on our findings.
      </>
    ),
    talks: [santaCrypt],
    tags: ['BLE', 'Embedded systems', 'Machine learning'],
  },
];

const competitions = [
  {
    name: 'Second Foundation Quant Hackathon 2026',
    result: '2nd place',
    detail: 'A trading bot that used wind, solar and demand forecasts to bid in hourly electricity auctions.',
    href: quantUrl,
  },
  {
    name: 'Second Foundation 2025',
    result: '2nd place',
    detail: 'We built the Go backend for Galactic Exchange. It matches orders and streams live order book updates.',
    href: 'https://github.com/olexamatej/second-foundation',
  },
  {
    name: 'Qminers',
    result: '5th / 61',
    detail: 'We built an order book simulator to test market-making strategies at different queue positions.',
    href: 'https://github.com/olexamatej/qminers-templated',
  },
  {
    name: 'Codex Hackathon',
    result: '8th / 80',
    detail: 'AuraKeeper reproduces runtime errors in a sandbox, generates patches and tests each fix.',
    href: 'https://github.com/olexamatej/aurakeeper',
  },
  {
    name: 'CyberApocalypse CTF 2025',
    result: 'Top 2.1% globally',
    detail: 'Team MVP, 166th of 8,130 teams. I wrote up my solution to the Contractor challenge.',
    href: '/blogs/contractor.html',
  },
  {
    name: 'BSEC 2026',
    result: '1st place',
    detail: 'We built a web app for creators with multi-agent editorial workflows. Agents analyze past posts, research web trends and verify filming locations. Four agents then pitch, rank and revise ideas for YouTube, Instagram and TikTok.',
    href: 'https://github.com/olexamatej/bsec-2026',
  },
  {
    name: 'BSEC 2025',
    result: '1st place',
    detail: 'A budgeting app where a virtual flower grows as you save toward each goal.',
    href: 'https://github.com/olexamatej/bsec-2025',
  },
  {
    name: 'Rakathon 2026',
    result: '2nd in category',
    detail: 'PillGaze helps oncology patients share their medication lists with doctors for review.',
    href: 'https://github.com/olexamatej/rakathon',
  },
  {
    name: 'CyberHeroes Academy 2025',
    result: 'Record score',
    detail: 'I was a SOC analyst in Binary Confidence’s live defense exercise. Our seven-person blue team was the first to beat the red team and earned the highest score in Academy history.',
    href: 'https://cyberheroesacademy.eu/event/1272/',
  },
];

function App() {
  return (
    <div className="portfolio">
      <SiteHeader active="overview" />

      <main>
        <section className="page-shell hero-section" id="overview">
          <div className="hero-copy">
            <h1>Matej Olexa</h1>
            <p className="hero-subtitle">Student researcher</p>

            <p className="hero-lede">
              I’m a researcher at Security@FIT in Brno and a master’s student in IT and AI. On our LLM Forensics project with Red Hat Research, I investigate how to detect edits to the knowledge stored in language models.
            </p>

            <div className="hero-connect">
              <div className="hero-connect-heading">
                <span className="hero-connect-label">Connect with me</span>
                <a
                  className="hero-cv-link"
                  href="/cv_olexa.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileText size={16} />
                  <span>CV</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="hero-socials" aria-label="Contact and social links">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <PortfolioLink key={label} className="hero-social-link" href={href}>
                    <Icon size={17} />
                    <span>{label}</span>
                  </PortfolioLink>
                ))}
              </div>
            </div>
          </div>

          <CurrentPanel />
        </section>

        <nav className="page-shell section-jump" aria-label="On this page">
          <span className="section-jump-label">
            <ArrowDown size={14} aria-hidden="true" />
            On this page
          </span>
          <div className="section-jump-links">
            <a href="#experience">Experience</a>
            <a href="#work">Selected work</a>
            <a href="#elsewhere">Talks &amp; competitions</a>
          </div>
        </nav>

        <section className="section page-shell" id="experience">
          <SectionHeading title="Experience" />

          <div className="experience-layout">
            <aside className="experience-aside">
              <span className="card-kicker">Education</span>
              <h3>Master’s student at BUT</h3>
              <p>
                MSc in Information Technology &amp; AI (expected 2027)<br />
                BSc in Information Technology (2025)
              </p>
              <a href="https://www.fit.vut.cz/" target="_blank" rel="noreferrer">
                Faculty of IT <ArrowUpRight size={16} />
              </a>
            </aside>

            <div className="timeline">
              {experience.map((item) => (
                <ExperienceItem key={`${item.role}-${item.period}`} {...item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section section-rule page-shell" id="work">
          <SectionHeading
            title="Selected work"
            description="Open-source research and competition projects."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <div className="section-links" id="writing">
            <a className="inline-link" href="/index-projects.html">
              All projects <ArrowUpRight size={17} />
            </a>
            <a className="inline-link" href="/writeups.html">
              All articles and CTF writeups <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="section section-rule page-shell" id="elsewhere">
          <SectionHeading title="Talks & competitions" />

          <div className="activity-layout">
            <div className="activity-column">
              <ActivityList title="Upcoming" items={upcomingSpeaking} valueKey="type" />
              <ActivityList title="Spoke at" items={speaking} valueKey="type" />
            </div>
            <div className="activity-column">
              <ActivityList title="Competitions" items={competitions} valueKey="result" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function CurrentPanel() {
  return (
    <aside className="current-panel" aria-label="Where I am now">
      <div className="current-panel-topline">
        <span className="card-kicker">Where I am now</span>
        <span>2025 — now</span>
      </div>

      <div className="current-panel-main">
        <span className="current-panel-id">Research question</span>
        <h2>LLM Forensics</h2>
        <p>
          Can we tell from a language model’s weights alone whether someone has changed a fact it learned?
        </p>
      </div>

      <dl className="current-facts">
        <div>
          <dt>Research group</dt>
          <dd>Security@FIT (BUT)</dd>
        </div>
        <div>
          <dt>Project partner</dt>
          <dd>Red Hat Research</dd>
        </div>
        <div>
          <dt>Degree</dt>
          <dd>MSc in IT &amp; AI (expected 2027)</dd>
        </div>
      </dl>

      <a href={researchUrl} target="_blank" rel="noreferrer">
        View research project <ArrowUpRight size={16} />
      </a>
    </aside>
  );
}

function SectionHeading({ title, description }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PortfolioLink({ href, children, ...props }) {
  const external = href.startsWith('http');

  return (
    <a
      {...props}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  );
}

function ActivityList({ title, items, valueKey }) {
  return (
    <section className="activity-group">
      <h3>{title}</h3>
      <div className="activity-list">
        {items.map((item) => (
          <div className="activity-item" key={item.name}>
            <div className="activity-copy">
              <strong>
                {item.href ? (
                  <PortfolioLink href={item.href}>{item.name}</PortfolioLink>
                ) : item.name}
              </strong>
              {item.detail && <span className="activity-detail">{item.detail}</span>}
            </div>
            <span className="activity-value">{item[valueKey]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ title, description, context, tech, links }) {
  return (
    <article className="project-card">
      <div className="project-topline">{context}</div>

      <div className="project-copy">
        <h3>
          <PortfolioLink href={links[0][1]}>{title}</PortfolioLink>
        </h3>
        <p>{description}</p>
        <div className="project-links">
          {links.map(([label, href]) => (
            <PortfolioLink key={label} href={href} aria-label={`${title} — ${label}`}>
              {label}
            </PortfolioLink>
          ))}
        </div>
      </div>

      <div className="project-footer">
        <div className="tag-row">
          {tech.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </article>
  );
}

function ExperienceItem({ period, role, company, description, talks, tags, highlights }) {
  return (
    <article className="experience-item">
      <div className="timeline-marker" />
      <time>{period}</time>
      <div className="experience-content">
        <h3>{role}</h3>
        <h4>{company}</h4>
        <p>{description}</p>
        {talks && (
          <p className="experience-talks">
            Presented at{' '}
            {talks.map(({ name, href }, index) => (
              <React.Fragment key={name}>
                {index > 0 && (index === talks.length - 1 ? ' and ' : ', ')}
                <PortfolioLink href={href}>{name}</PortfolioLink>
              </React.Fragment>
            ))}.
          </p>
        )}
        <div className="tag-row">
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        {highlights?.map((item) => (
          <ExperienceHighlight key={item.title} {...item} />
        ))}
      </div>
    </article>
  );
}

function ExperienceHighlight({ context, title, description, links, secondary }) {
  const titleId = React.useId();

  return (
    <section
      className={secondary ? 'experience-highlight secondary' : 'experience-highlight'}
      aria-labelledby={titleId}
    >
      <span className="card-kicker">{context}</span>
      <h4 id={titleId}>{title}</h4>
      <p>{description}</p>
      <div className="experience-highlight-links">
        {links.map(([label, href]) => (
          <PortfolioLink key={href} className="inline-link" href={href}>
            {label} <ArrowUpRight size={15} />
          </PortfolioLink>
        ))}
      </div>
    </section>
  );
}

export default App;
