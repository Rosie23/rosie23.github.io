import React from 'react';
import { Link } from 'react-router-dom';
import './Projects.css';

export const ProjectVisual = ({ project }) => (
  <div className={`project-visual ${project.imageFit === 'contain' ? 'project-visual-contain' : ''}`}>
    {project.image ? (
      <img src={project.image} alt={project.imageAlt} />
    ) : (
      <i className={`fas ${project.icon}`} aria-hidden="true"></i>
    )}
  </div>
);

const ProjectCard = ({ project }) => (
  <Link to={`/projects/${project.slug}`} className="project-card">
    <ProjectVisual project={project} />
    <div className="project-card-body">
      <span className="status-badge">{project.status}</span>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-tagline">{project.tagline}</p>
      <p className="project-card-summary">{project.summary}</p>
      <span className="project-card-more">Find out more →</span>
    </div>
  </Link>
);

export default ProjectCard;
