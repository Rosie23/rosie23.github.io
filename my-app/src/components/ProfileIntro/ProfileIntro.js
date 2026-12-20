import React from 'react';
import { Link } from 'react-router-dom';

const ProfileIntro = () => {
  return (
    <div className="text-center md:text-left">
      <h1 className="text-3xl font-bold text-[#2D336B]">Hi, I'm Rosie!</h1>
      <p className="mt-4 text-lg leading-relaxed">
        I'm a self-employed data scientist with a PhD in Stem Cell Research. I co-founded{' '}
        <a href="https://www.wild-imaging.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          WILD Imaging
        </a>, a digital pathology company, manage the website for the{' '}
        <a href="https://baup.org.uk/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          British Association of Urological Pathologists (BAUP)
        </a>, and volunteer for the cancer charity{' '}
        <a href="https://africacanceraction.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          ACAT
        </a>.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-start">
        <Link to="/projects" className="btn w-full sm:w-auto">Projects</Link>
        <Link to="/dataviz" className="btn w-full sm:w-auto">Data Viz</Link>
        <Link to="/blog/neuroshiny" className="btn w-full sm:w-auto">Shiny</Link>
        <Link to="/robotics" className="btn w-full sm:w-auto">Robotics</Link>
        <Link to="/research" className="btn w-full sm:w-auto">Research</Link>
        <Link to="/blog" className="btn w-full sm:w-auto">Blog</Link>
      </div>
    </div>
  );
};

export default ProfileIntro;
