import DownloadPdfButton from '../components/DownloadPdfButton';
import WaveCanvas from '../components/WaveCanvas';

const contactInfo = [
  { label: 'Phone', value: '+1 437 243 3693', href: 'tel:+14372433693' },
  { label: 'Email', value: 'alex@seshwithfriends.org', href: 'mailto:alex@seshwithfriends.org' },
  { label: 'LinkedIn', value: 'linkedin.com/in/amorac', href: 'https://www.linkedin.com/in/amorac/' },
  { label: 'Website', value: 'eloruga.com', href: 'http://www.eloruga.com' },
  { label: 'GitHub', value: 'github.com/Oruga420', href: 'https://github.com/Oruga420' },
];

const expertise = [
  'Generative AI',
  'LLMs (GPT, Claude, Gemini)',
  'Agentic Workflows',
  'RAG',
  'Prompt Engineering',
  'Model Context Protocol (MCP)',
  'Python',
  'Next.js',
  'API Integration',
  'QA Engineering',
  'Google Cloud Platform (GCP)',
  'AWS',
  'Vercel',
  'Salesforce (AI Associate, Admin)',
  'Agentforce',
  'Zapier',
  'English (Native/Bilingual)',
  'Spanish (Full Professional)',
];

const experiences = [
  {
    role: 'AI Solutions Architect',
    company: 'Assent',
    period: 'February 2025 - Present',
    location: 'Canada (Remote)',
    bullets: [
      'Saved the company over 20,000 man-hours in one year and over $1 million in costs by identifying and deploying GenAI automations and Agentic Workflows.',
      'Drove internal AI adoption from 47% to 97%, empowering teams with tools that seamlessly integrate into their daily workflows.',
      'Built custom MCP servers and live RAG connections to allow AI agents to safely access compliance data and execute multi-step operations.',
      'Deployed secure, scalable AI architectures using GCP and Python to solve specific internal business challenges.',
    ],
  },
  {
    role: 'AI Solutions Architect',
    company: 'Sesh | Ai Solutions',
    period: 'November 2021 - Present',
    location: 'Toronto, Ontario',
    bullets: [
      'Designed the architecture for over 120 GenAI applications and built 90+ chatbots to solve day-to-day business problems for a variety of clients.',
      'Lead a community of 100+ people, conducting webinars and tutorials to translate AI technical concepts into practical business applications.',
      'Delivered hands-on development for 40+ small businesses, implementing GenAI workflows that automate operations and reduce manual overhead.',
    ],
  },
  {
    role: 'Salesforce Consultant (AI Focus)',
    company: 'Online Business Systems',
    period: 'June 2024 - November 2024',
    location: 'Toronto, Ontario',
    bullets: [
      'Configured Salesforce Agentforce assistants, defining prompts, actions, and data access to create copilot-style experiences for enterprise users.',
      'Wired AI agents into existing business processes to ensure high utility and adoption across sales and marketing teams.',
    ],
  },
  {
    role: 'Salesforce Manager',
    company: 'Globalization Partners',
    period: 'November 2018 - November 2023',
    location: 'Ontario, Canada',
    bullets: [
      "Led the development of 'GIA', an internal chatbot, and pioneered early GenAI workflows for Jira ticket automation and code assistance.",
      'Applied "vibe coding" patterns and LLM support to accelerate development cycles while maintaining strict governance and compliance.',
    ],
  },
];

const education = [
  {
    school: 'Universidad Marista de MAcrida',
    credential: 'Ingenieria en Sistemas (B.S. Systems Engineering)',
    period: '2004 - 2007',
  },
];

const community = [
  'Regular presenter for Latinas in Tech and Somos Latinos in Tech Ottawa, focusing on AI adoption and career growth in tech.',
  'Creator of tutorials and demos helping non-technical users extrapolate AI technology into their daily tasks.',
];

const certifications = [
  'Salesforce Certified AI Associate',
  'Salesforce Certified Administrator (SCA)',
];

const summaryText =
  'AI Solutions Architect and AI Agent Developer with extensive experience establishing Internal AI Centers of Excellence. I have architected over 120 GenAI applications and 90+ chatbots, delivering over $1 million in savings and 20,000+ man-hours reclaimed annually. My expertise bridges the gap between complex LLM agentic frameworks (Python, LangChain, Custom MCP) and measurable business ROI. I specialize in deploying AI agents on cloud infrastructure (GCP, AWS, Vercel) that solve internal business challenges while adhering to strict governance and security standards.';

export default function Home() {
  return (
    <main id="resume-page" className="resume-shell">
      <section className="hero-card">
        <WaveCanvas />
        <div className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">AI Solutions Architect | AI Agent Developer</p>
            <h1>Alejandro De La Mora</h1>
            <p className="subtitle">
              AI Solutions Architect and AI Agent Developer with extensive experience establishing Internal AI Centers
              of Excellence.
            </p>
            <div className="hero-tags">
              <span className="tag">Internal AI CoE Builder</span>
              <span className="tag">Agent Development</span>
              <span className="tag">Governance-first</span>
            </div>
          </div>
          <div className="contact-card">
            <div className="contact-card__top">
              <p className="contact-label">Contact</p>
              <DownloadPdfButton />
            </div>
            <ul className="contact-list">
              {contactInfo.map((item) => (
                <li key={item.label}>
                  <span className="contact-key">{item.label}</span>
                  <a href={item.href} target="_blank" rel="noreferrer" className="contact-value">
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section card">
        <div className="section-heading">
          <h2>Professional Summary</h2>
          <div className="highlight-badge">20,000+ hours saved</div>
        </div>
        <p className="summary-text">{summaryText}</p>
        <div className="metrics-grid">
          <div className="metric-pill">
            <span className="metric-number">120+</span>
            <span className="metric-label">GenAI apps</span>
          </div>
          <div className="metric-pill">
            <span className="metric-number">90+</span>
            <span className="metric-label">Chatbots delivered</span>
          </div>
          <div className="metric-pill">
            <span className="metric-number">$1M+</span>
            <span className="metric-label">Annual savings</span>
          </div>
        </div>
      </section>

      <section className="section card">
        <div className="section-heading">
          <h2>Areas of Expertise</h2>
          <div className="doodle-line" aria-hidden="true" />
        </div>
        <div className="pill-grid">
          {expertise.map((item) => (
            <span key={item} className="pill">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>Work Experience</h2>
        <div className="experience-list">
          {experiences.map((job) => (
            <article key={`${job.company}-${job.role}`} className="experience-card">
              <header className="experience-header">
                <div>
                  <p className="job-role">{job.role}</p>
                  <p className="job-company">{job.company}</p>
                  <p className="job-location">{job.location}</p>
                </div>
                <span className="job-period">{job.period}</span>
              </header>
              <ul className="bullet-list">
                {job.bullets.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section card">
        <h2>Education</h2>
        <div className="education-list">
          {education.map((item) => (
            <div key={item.school} className="education-card">
              <p className="edu-school">{item.school}</p>
              <p className="edu-cred">{item.credential}</p>
              <p className="edu-period">{item.period}</p>
            </div>
          ))}
        </div>
        <div className="extras-grid">
          <div className="extra-card">
            <h3>Community & Speaking</h3>
            <ul className="bullet-list">
              {community.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="extra-card">
            <h3>Certifications</h3>
            <ul className="bullet-list">
              {certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
