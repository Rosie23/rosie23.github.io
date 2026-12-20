import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../../content/projects';
import { ProjectVisual } from './ProjectCard';
import AskBaupDiagram from './AskBaupDiagram';
import { Page, PageSection } from '../Page/Page';
import ZoomableImage from './ZoomableImage';

const ProjectPage = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Page title="Project not found" intro={<Link to="/projects" className="project-back">← All projects</Link>} />
    );
  }

  return (
    <Page
      header={
        <>
          <Link to="/projects" className="project-back">← All projects</Link>
          <div className="project-hero">
            <div>
              <span className="status-badge">{project.status}</span>
              <h1 className="page-title">{project.title}</h1>
              <p className="project-lead">{project.tagline}</p>
              <p className="project-role">{project.role}</p>
            </div>
            {project.slug === 'ask-baup' ? (
              <div className="project-visual"><AskBaupDiagram /></div>
            ) : (
              <ProjectVisual project={project} />
            )}
          </div>
        </>
      }
    >
      <PageSection>
        {project.intro.map((text) => <p key={text} className="content-paragraph">{text}</p>)}
        {project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((link) =>
              link.to ? (
                <Link key={link.label} to={link.to} className="project-link">{link.label}</Link>
              ) : (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="project-link project-link-primary">
                  {link.label}
                </a>
              )
            )}
          </div>
        )}
        {project.note && <p className="project-note">{project.note}</p>}
      </PageSection>

      {project.screenshot && (
        <PageSection title="See it in action">
          <ZoomableImage src={project.image} alt={project.imageAlt} />
        </PageSection>
      )}

      {project.sections.map((section) => (
        <PageSection key={section.title} title={section.title}>
          {section.text?.map((text) => <p key={text} className="content-paragraph">{text}</p>)}
          {section.items && (
            <ul className="feature-grid">
              {section.items.map((item) => (
                <li key={item.title}>
                  <i className={`fas ${item.icon}`} aria-hidden="true"></i>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          )}
        </PageSection>
      ))}

      <PageSection title="Built with">
        <ul className="tech-list">
          {project.tech.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </PageSection>
    </Page>
  );
};

export default ProjectPage;
