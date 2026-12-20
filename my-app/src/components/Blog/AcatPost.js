import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from './blogData';
import '../Projects/Projects.css';

const ext = { className: 'project-text-link', target: '_blank', rel: 'noopener noreferrer' };

const AcatPost = () => {
  const post = blogPosts.find((p) => p.id === 'acat-website');

  return (
    <main className="project-page">
      <Link to="/blog" className="project-back">← Back to Blog</Link>
      <h1 className="page-title">{post.title}</h1>
      <p style={{ marginBottom: '2rem' }}>{post.date}</p>

      <section className="project-section">
        <p className="content-paragraph">
          When I set out to create a website for <a href="https://africacanceraction.org" {...ext}>Africa Cancer Action Trust (ACAT)</a>,
          I had no idea how much of a hassle it would be. My first attempts with WordPress editors were a nightmare: constantly
          losing data, breaking layouts, and having to start over. After hours of frustration, I decided to ditch WordPress and
          dive into my happy place, coding.
        </p>
        <img src="/img/projects/acat-website-2025.jpg" alt="The first version of the ACAT website" className="article-image" />
      </section>

      <section className="project-section">
        <h2 className="project-heading">Finding the Right Template</h2>
        <p className="content-paragraph">
          I didn't want to waste time designing from scratch, so I hunted for a template suited to a charity website. After
          browsing <a href="https://html5up.net" {...ext}>HTML5 UP</a> and <a href="https://themewagon.com" {...ext}>ThemeWagon</a>,
          I used ChatGPT to compare options and suggest the best one. Eventually, I found a clean, simple, and adaptable template
          that fit perfectly.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-heading">ChatGPT as My Web Assistant</h2>
        <p className="content-paragraph">
          Once I had the foundation, ChatGPT helped me tweak and improve it, whether refining content, adjusting layouts, or
          troubleshooting issues.
        </p>
        <h3 className="project-subheading">Writing Text Blurbs</h3>
        <p className="content-paragraph">
          ChatGPT was great at generating short, engaging blurbs. Whether it was section descriptions, headlines, or calls to
          action, it provided a strong starting point that I could fine-tune.
        </p>
        <h3 className="project-subheading">Formatting Suggestions</h3>
        <p className="content-paragraph">
          It also helped optimise formatting, suggesting better content structure for readability and navigation. ChatGPT made it
          easier to spot layout issues and streamline the page flow.
        </p>
        <h3 className="project-subheading">Automating the Publications Section</h3>
        <p className="content-paragraph">
          For the publications section, I realised I could just upload my files, and ChatGPT would extract the titles, authors,
          and abstracts, then generate a clean HTML section.
        </p>
        <h3 className="project-subheading">Debugging Broken Code</h3>
        <p className="content-paragraph">
          No coding project is complete without breaking something. After missing a closing <code>&lt;div&gt;</code> tag, I
          completely messed up my layout. I copied the code into ChatGPT, and it quickly spotted the mistake and provided a fix.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-heading">My Coding Setup</h2>
        <p className="content-paragraph">
          I used <strong>Visual Studio Code</strong> with key extensions like <strong>SFTP</strong> for quick server updates
          and <strong>Live Server</strong> to preview changes instantly. This setup made coding and testing smooth and efficient.
        </p>
        <h3 className="project-subheading">The Importance of Basic Coding Knowledge</h3>
        <p className="content-paragraph">
          While ChatGPT was helpful, knowing some coding basics made a big difference. It often generated repetitive code,
          duplicating JavaScript across multiple pages or overusing styling. Spotting these inefficiencies, I asked ChatGPT to
          consolidate scripts into a single file or create reusable components, making my code much cleaner and easier to maintain.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-heading">Optimising for SEO with ChatGPT</h2>
        <p className="content-paragraph">
          A great site isn't enough if no one can find it. ChatGPT gave me SEO tips, like optimising meta descriptions,
          structuring headings correctly, improving load speed, and using relevant keywords. It even generated code snippets for
          sitemaps and meta tags, making it easy to implement SEO best practices.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-heading">The Fun and Satisfaction of Building a Website in a Weekend</h2>
        <p className="content-paragraph">
          Despite the challenges, building this website was surprisingly fun. Once I got into the groove, it became an exciting
          challenge rather than a struggle. Best of all, I built the entire site in just a weekend! Seeing it come together piece
          by piece was incredibly satisfying.
        </p>
        <p className="content-paragraph">
          If you're struggling with web development, my advice is: experiment, use available tools, and don't stress perfection.
          Sometimes, a mix of pre-made templates and AI-powered assistance is all you need to turn frustration into success.
        </p>
        <p className="content-paragraph">(And yes, of course, ChatGPT also wrote this blog post for me!)</p>
      </section>

      <Link to="/projects/acat-website" className="project-link" style={{ display: 'inline-block' }}>See the ACAT project page</Link>
    </main>
  );
};

export default AcatPost;
