import React from 'react';
import { projects } from '../../content/projects';
import ProjectCard from './ProjectCard';

const ProjectsPage = () => (
  <main className="project-page">
    <h1 className="page-title">Projects</h1>
    <p className="project-lead">
      What I'm working on now, mostly where data science meets pathology. These are all works in progress.
    </p>
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  </main>
);

export default ProjectsPage;
