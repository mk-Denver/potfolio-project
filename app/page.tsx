import Link from 'next/link';
import GitHubLink from '@/components/GitHubLink';
import TerminalBlock from '@/components/TerminalBlock';
import SectionLabel from '@/components/SectionLabel';
import StatusBadge from '@/components/StatusBadge';
import ProjectCard from '@/components/ProjectCard';
import StackBadges from '@/components/StackBadges';
import {
  profile,
  specs,
  workspace,
  articles,
  focusAreas,
  projects,
  hackathon,
} from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">$ whoami</p>
            <h1>{profile.name}</h1>
            <p className="heroLead">
              {profile.role} focused on open-source protocol infrastructure
              (Bitcoin, Lightning, Nostr), Rust and TypeScript developer tooling,
              and technical writing.
            </p>
            <p className="heroText">
              I contribute to protocol specifications, build Bitcoin and Nostr
              developer tooling, and write technical deep-dives. No product
              marketing — just specs, code, and writing.
            </p>
            <div className="actions">
              <GitHubLink href={profile.github} variant="solid">
                github.com/{profile.handle}
              </GitHubLink>
              <Link href="/projects" className="btn btnSecondary">
                View projects
              </Link>
              <Link href="/specifications" className="btn btnSecondary">
                View specifications
              </Link>
            </div>
            <div className="heroMeta">
              <span>{profile.location}</span>
              <a href={profile.x} target="_blank" rel="noreferrer">
                {profile.xHandle}
              </a>
              <a href={profile.bitcoinPlusPlus} target="_blank" rel="noreferrer">
                bitcoin++
              </a>
            </div>
            <div className="donateInline">
              <iframe
                src="https://github.com/sponsors/mk-Denver/button"
                title="Sponsor mk-Denver"
                height="32"
                width="114"
                style={{ border: 0, borderRadius: 6 }}
              ></iframe>
              <Link href="/donate" className="donateBtn">
                ₿ Donate
              </Link>
            </div>
          </div>
          <TerminalBlock
            title="~/public"
            lines={[
              { prompt: '$', content: 'ls -1 ~/public', tone: 'default' },
              { content: 'pontexplorer          ts', tone: 'muted' },
              { content: 'lightning-escrow      js', tone: 'muted' },
              { content: 'PontHTLC              rust', tone: 'muted' },
              { content: 'pontpay               ts', tone: 'muted' },
              { content: 'lnpesa                btc++ nairobi', tone: 'accent' },
              { prompt: '$', content: 'git log -1 --oneline', tone: 'default' },
              { content: 'PIP-01 escrows · PR #12 merged', tone: 'success' },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionLabel index="01">index</SectionLabel>
          <div className="laneGrid">
            {focusAreas.map((area, i) => (
              <Link key={area.key} href={`/${area.key}`} className="laneCard">
                <span className="laneIndex">0{i + 1}</span>
                <h2 className="laneTitle">{area.label}</h2>
                <p>{area.blurb}</p>
                <span className="cardCta">{area.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <div>
              <SectionLabel index="02">projects</SectionLabel>
              <h2>Featured implementations</h2>
            </div>
            <Link href="/projects" className="textLink">
              All projects →
            </Link>
          </div>
          <p className="sectionIntro">
            Public Bitcoin, Lightning, and Nostr software. Repositories and live
            endpoints only.
          </p>
          <div className="featuredGrid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionLabel index="03">hackathon</SectionLabel>
          <div className="hackathonPanel">
            <div>
              <p className="projectKicker">
                <span>{hackathon.event}</span>
                <span>{hackathon.date}</span>
              </p>
              <h2>{hackathon.name}</h2>
              <p className="awardLine">{hackathon.award}</p>
              <p className="muted">{hackathon.summary}</p>
              <StackBadges items={[...hackathon.stack]} />
              <div className="actions">
                <GitHubLink href={hackathon.repo.url} variant="solid">
                  {hackathon.repo.name}
                </GitHubLink>
                <a
                  href={hackathon.eventRecord.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btnSecondary"
                >
                  Event record
                </a>
              </div>
            </div>
            <TerminalBlock
              title="lnpesa"
              lines={[
                { prompt: '$', content: 'ussd dial *384#', tone: 'default' },
                { content: 'name · payment method · liquidity', tone: 'muted' },
                { content: 'register pontmore agent', tone: 'muted' },
                { content: 'signed kind 30360 on public relays', tone: 'success' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container splitGrid">
          <div>
            <SectionLabel index="04">specification</SectionLabel>
            <h2>{specs[0].title}</h2>
            <div className="specMeta">
              <StatusBadge status={specs[0].status} />
              <span className="specRepo">{specs[0].repo.name}</span>
            </div>
            <p className="muted">{specs[0].summary}</p>
            <div className="actions">
              <Link href="/specifications" className="btn btnSecondary">
                Read the spec
              </Link>
              <GitHubLink href="https://github.com/pontmore/protocol/pull/12">
                PR #12
              </GitHubLink>
            </div>
          </div>
          <div>
            <SectionLabel index="05">workspace</SectionLabel>
            <h2>{workspace.name}</h2>
            <p className="muted">{workspace.description}</p>
            <div className="pillWrap">
              {workspace.themes.map((theme) => (
                <span className="pill" key={theme}>
                  {theme}
                </span>
              ))}
            </div>
            <div className="actions">
              <Link href="/tooling" className="btn btnSecondary">
                Explore crates
              </Link>
              <GitHubLink href={workspace.repo.url}>{workspace.repo.name}</GitHubLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sectionHead">
            <div>
              <SectionLabel index="06">writing</SectionLabel>
              <h2>Technical deep-dives</h2>
            </div>
            <Link href="/articles" className="textLink">
              All articles →
            </Link>
          </div>
          <p className="sectionIntro">
            Published with <span className="accent">DEV Community</span> and{' '}
            <span className="accent">Open Bitcoin Africa</span> on protocol
            design, service discovery, and escrow architecture.
          </p>
          <div className="writingList">
            {articles.map((article) => (
              <article className="writingItem" key={article.slug}>
                <div className="writingMeta">
                  <span>{article.date}</span>
                  <span>{article.publication}</span>
                </div>
                <div>
                  {article.url ? (
                    <a href={article.url} target="_blank" rel="noreferrer">
                      <h3>{article.title}</h3>
                    </a>
                  ) : (
                    <h3>{article.title}</h3>
                  )}
                  <p>{article.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
