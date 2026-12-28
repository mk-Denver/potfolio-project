import type { Metadata } from 'next';
import Link from 'next/link';
import GitHubLink from '@/components/GitHubLink';
import SectionLabel from '@/components/SectionLabel';
import TerminalBlock from '@/components/TerminalBlock';
import ProjectCard from '@/components/ProjectCard';
import StackBadges from '@/components/StackBadges';
import { hackathon, profile, projects, supportingTools } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Public Bitcoin, Lightning, Nostr, and Pontmore projects — swap exploration, Lightning escrow, HTLC settlement, agent networks, and protocol tooling.',
};

export default function ProjectsPage() {
  return (
    <>
      <section className="pageHeader">
        <div className="container">
          <p className="breadcrumb">
            <Link href="/">~/home</Link> / projects
          </p>
          <h1>Projects</h1>
          <p className="pageLead">
            Public implementations for Bitcoin, Lightning, Nostr, and the
            Pontmore protocol. Specs, repositories, and live endpoints only.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionLabel index="impl">implementations</SectionLabel>
          <h2>Protocol software</h2>
          <p className="sectionIntro">
            Swap reconstruction, Lightning escrow, HTLC settlement, and Nostr
            agent networks.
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
          <SectionLabel index="hack">hackathon</SectionLabel>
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
                  {hackathon.eventRecord.label}
                </a>
              </div>
            </div>
            <TerminalBlock
              title="lnpesa"
              lines={[
                { prompt: '$', content: 'ussd dial *384#', tone: 'default' },
                { content: 'register pontmore agent · publish kind 30360', tone: 'muted' },
                { content: 'signed nostr event on public relays', tone: 'success' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionLabel index="tools">supporting tooling</SectionLabel>
          <h2>Pontmore test clients</h2>
          <p className="sectionIntro">
            Fuzzing protocol objects and exercising escrow discovery against
            live Lightning payments.
          </p>
          <div className="compactList">
            {supportingTools.map((tool) => (
              <ProjectCard key={tool.slug} project={tool} featured />
            ))}
          </div>
          <p className="profileNote">
            Hackathon record:{' '}
            <a
              href={profile.bitcoinPlusPlus}
              target="_blank"
              rel="noreferrer"
              className="textLink"
            >
              bitcoin++ / denver-mtange
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
