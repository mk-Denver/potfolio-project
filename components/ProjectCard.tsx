import GitHubLink from '@/components/GitHubLink';
import StackBadges from '@/components/StackBadges';
import type { Project } from '@/lib/content';

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article className={featured ? 'projectCard projectCardFeatured' : 'projectCard'}>
      <div className="projectCardTop">
        <p className="projectKicker">
          <span>{project.language}</span>
          <span>{project.period}</span>
        </p>
        <h3 className="projectName">{project.name}</h3>
        <p className="projectTitle">{project.title}</p>
      </div>
      <p className="projectSummary">{project.summary}</p>
      <StackBadges items={project.stack} />
      {featured && (
        <ul className="projectPoints">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <div className="projectLinks">
        <GitHubLink href={project.repo.url}>{project.name}</GitHubLink>
        {project.links?.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="textLink"
          >
            {link.label} ↗
          </a>
        ))}
      </div>
    </article>
  );
}
