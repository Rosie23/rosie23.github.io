import React from 'react';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import ProjectsPage from './components/Projects/ProjectsPage';
import ProjectPage from './components/Projects/ProjectPage';
import Renovation from './components/Renovation/Renovation';
import Research from './components/Research/Research';
import AcatPost from './components/Blog/AcatPost';
import Navbar from './components/Navbar/Navbar';
import HomePage from './components/HomePage/HomePage';
import DataViz from './components/DataViz/DataViz';
import Shiny from './components/Shiny/Shiny';
import Robotics from './components/Robotics/Robotics';
import BlogPage from './components/Blog/BlogPage';
import BlogPostPage from './components/Blog/BlogPostPage';
import DaiDipperPost from './components/Blog/DaiDipperPost';
import NeuroShinyPost from './components/Blog/NeuroShinyPost';
import './index.css';

// Start each page at the top when following a link
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/research" element={<Research />} />
          <Route path="/renovation" element={<Renovation />} />
          <Route path="/dataviz" element={<DataViz />} />
          <Route path="/shiny" element={<Shiny />} />
          <Route path="/robotics" element={<Robotics />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/daidipper" element={<DaiDipperPost />} />
          <Route path="/blog/neuroshiny" element={<NeuroShinyPost />} />
          <Route path="/blog/acat-website" element={<AcatPost />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;