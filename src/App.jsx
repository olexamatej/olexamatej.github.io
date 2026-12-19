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
const energyMarketUrl = 'https://github.com/olexamatej/second-foundation';
const projects = [
  {
    title: 'Latium',
    context: 'Open-source LLM forensics',
    description:
      'I built Latium to trace, edit, and detect changes to factual knowledge in language models. It can detect edits directly from model weights without a reference model.',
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
      'Distributed ESP32 probes passively monitor Bluetooth Low Energy traffic. I trained an MLP and a 1D CNN in PyTorch to detect BLE connection events, reaching a 96% F1 score.',
    tech: ['ESP32', 'PyTorch', 'C'],
    links: [
      ['GitHub', 'https://github.com/olexamatej/monitoring-bluetooth-low-energy'],
      ['Paper', 'https://excel.fit.vutbr.cz/submissions/2025/048/48.pdf'],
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
      ['Article', '/blogs/code-model-security-repairs.html'],
      ['GitHub', 'https://github.com/olexamatej/code-model-security-repairs'],
    ],
  },
  {
    title: 'Real-Time Energy Market',
    context: 'Second Foundation 2025, 2nd place',
    description:
      'I built the Go backend for a real-time energy trading simulation. Our four-person team placed second at the 2025 Second Foundation hackathon.',
    tech: ['Go', 'Concurrency'],
    links: [['GitHub', energyMarketUrl]],
  },
];

const experience = [
  {
    period: '09.2025 — now',
    role: 'LLM Security Researcher',
    company: 'Security@FIT, Brno University of Technology',
    description:
      'I develop methods to detect knowledge edits made with ROME and MEMIT as part of the LLM Forensics project with Red Hat Research.',
    tags: ['LLM forensics', 'PyTorch', 'Research'],
    highlight: <TaiwanTrip />,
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
    description:
      'I co-developed a distributed ESP32 monitoring system and trained neural networks to detect BLE connection events from passive advertising data. Our work earned Professional Recognition at EXCEL@FIT 2025, and I presented it at SantaCrypt 2025.',
    tags: ['BLE', 'Embedded systems', 'Machine learning'],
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

const speaking = [
  {
    name: 'MAIDAY',
    type: 'Workshop',
    detail: '4–5 November 2026, Brno',
    href: 'https://maiday.cz/',
  },
  {
    name: 'Cybercamp.ai',
    type: 'Talk',
    detail: '6 November 2026, Brno',
    href: 'https://cybercamp.ai/',
  },
  { name: 'SantaCrypt 2025', type: 'Talk', href: 'https://mkb.tns.cz/index.short.html.en' },
  { name: 'Brno AI Meetup', type: 'AI meetup', href: 'https://www.brno.ai/en/' },
  {
    name: 'DevConf.cz',
    type: 'Developer conference',
    href: 'https://research.redhat.com/blog/2026/06/11/devconf-cz-research-related-highlights/',
  },
];

const competitions = [
  {
    name: 'Second Foundation Quant Hackathon 2026',
    result: '2nd place',
    href: 'https://github.com/olexamatej/second-foundation-quant',
  },
  { name: 'Second Foundation 2025', result: '2nd place', href: energyMarketUrl },
  {
    name: 'Qminers',
    result: '5th / 61',
    detail: 'Algorithmic trading & quant hackathon',
    href: 'https://arena.qminers.com/',
  },
  {
    name: 'Codex Hackathon',
    result: '8th / 80',
    href: 'https://github.com/olexamatej/aurakeeper',
  },
  {
    name: 'CyberApocalypse CTF 2025',
    result: 'Top 2.1% globally',
    detail: '166th / 8,130, Team MVP',
    href: '/blogs/contractor.html',
  },
  {
    name: 'BSEC 2026',
    result: '1st place',
    detail: 'BUT hackathon',
    href: 'https://github.com/olexamatej/bsec-2026',
  },
  {
    name: 'BSEC 2025',
    result: '1st place',
    detail: 'BUT hackathon',
    href: 'https://github.com/TheRamsay/bsec-2025',
  },
  {
    name: 'Rakathon',
    result: '2nd in category',
    detail: 'Nationwide AI hackathon against cancer, October 2026',
    href: 'https://www.rakathon.cz/',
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
            <a href="#work">Selected work</a>
            <a href="#experience">Experience</a>
            <a href="#writing">Writing</a>
            <a href="#elsewhere">Talks &amp; competitions</a>
          </div>
        </nav>

        <section className="section page-shell" id="work">
          <SectionHeading
            title="Selected work"
            description="Open-source research and competition projects."
          />

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <div className="section-links">
            <a className="inline-link" href="/index-projects.html">
              All projects <ArrowUpRight size={17} />
            </a>
            <a className="inline-link" href="/writeups.html#ctf-collections">
              CTF writeups <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="section section-rule page-shell" id="experience">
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

        <section className="section section-rule page-shell" id="writing">
          <SectionHeading title="Selected writing" />
          <div className="overview-writing">
            {ARTICLES.filter((article) => article.featured).map((article) => (
              <a href={article.url} key={article.id}>
                <span className="card-kicker">{article.category}</span>
                <h3>{article.title}</h3>
                <span className="writing-meta">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="section-links">
            <a className="inline-link" href="/writeups.html">
              All articles and writeups <ArrowUpRight size={17} />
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

function ExperienceItem({ period, role, company, description, tags, highlight }) {
  return (
    <article className="experience-item">
      <div className="timeline-marker" />
      <time>{period}</time>
      <div className="experience-content">
        <h3>{role}</h3>
        <h4>{company}</h4>
        <p>{description}</p>
        <div className="tag-row">
          {tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        {highlight}
      </div>
    </article>
  );
}

function TaiwanTrip() {
  return (
    <section className="research-trip" aria-labelledby="taiwan-title">
      <span className="card-kicker">Research trip — August 2026</span>
      <h4 id="taiwan-title">Taiwan & HITCON</h4>
      <p>
        I represented Security@FIT on a research trip to Taiwan, attending HITCON
        and sharing my LLM security research with universities and labs including
        Taiwan AI Labs, Panasonic Cybersecurity Lab, and Academia Sinica.
      </p>
      <div className="research-trip-links">
        <PortfolioLink
          className="inline-link"
          href="https://www.fit.vut.cz/fit/press/d378139/.en"
        >
          FIT BUT recap <ArrowUpRight size={15} />
        </PortfolioLink>
        <PortfolioLink
          className="inline-link"
          href="https://mzv.gov.cz/taipei/en/economy_and_trade/czech_researchers_strengthen.html"
        >
          Czech office in Taipei <ArrowUpRight size={15} />
        </PortfolioLink>
      </div>
    </section>
  );
}

export default App;
