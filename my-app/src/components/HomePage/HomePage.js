import React from 'react';
import './HomePage.css';
import BioImage from '../BioImage/BioImage';
import ProfileIntro from '../ProfileIntro/ProfileIntro';
import { projects } from '../../content/projects';
import ProjectCard from '../Projects/ProjectCard';
import HomepageSection from '../HomepageSection/HomepageSection';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24">
        <div className="flex flex-col md:flex-row md:items-center md:gap-12">
          <BioImage />
          <ProfileIntro />
        </div>
      </div>
      <div className="mt-16">
        <HomepageSection />
      </div>
      <section className="home-projects">
        <h2 className="section-title">What I'm working on</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;