import React from 'react';
import { projects } from '../../content/projects';
import { Page, PageSection } from '../Page/Page';
import ProjectCard from './ProjectCard';

const ProjectsPage = () => (
  <Page
    title="Projects"
    intro="What I'm working on now, mostly where data science meets pathology. These are all works in progress."
  >
    <PageSection>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </PageSection>
  </Page>
);

export default ProjectsPage;
