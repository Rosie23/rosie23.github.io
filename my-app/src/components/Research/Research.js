import React from 'react';
import { Link } from 'react-router-dom';
import { publications, scholarProfile } from '../../content/publications';
import '../Projects/Projects.css';

const ME = 'Rosie Griffiths';

const Research = () => (
  <main className="project-page">
    <h1 className="page-title">Research</h1>
    <p className="project-lead">Before data science, I spent eight years in the lab working with stem cells.</p>

    <div className="research-sections">
      <section className="project-section">
        <h2 className="project-heading">PhD in Stem Cell Research</h2>
        <p className="project-role" style={{ marginTop: 0, marginBottom: '1rem' }}>University of Manchester</p>
        <p className="content-paragraph">
          We were interested in making cartilage from stem cells to treat osteoarthritis. I used large RNA-seq
          datasets to work out the mechanisms by which stem cells become cartilage.
        </p>
        <p className="content-paragraph">
          The study was published in <em>Scientific Reports</em> in 2020:{' '}
          <a className="project-text-link" href="https://doi.org/10.1038/s41598-020-61734-4" target="_blank" rel="noopener noreferrer">
            The Transcription Factor-microRNA Regulatory Network during hESC-chondrogenesis
          </a>.
        </p>
        <iframe
          className="research-video"
          src="https://www.youtube-nocookie.com/embed/bW0mrekvoqI"
          title="Cell Therapy for Osteoarthritis, a video by Rosie Griffiths"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </section>

      <section className="project-section">
        <h2 className="project-heading">Post-doctoral Research Associate</h2>
        <p className="project-role" style={{ marginTop: 0, marginBottom: '1rem' }}>University of Edinburgh</p>
        <p className="content-paragraph">
          After my PhD I moved to Edinburgh to make a 3D stem cell model of the human thalamus, to help study the
          causes of Autism Spectrum Disorders.
        </p>
        <p className="content-paragraph">
          I was constantly downloading and plotting gene expression datasets to find markers of the thalamus, which
          is how <Link className="project-text-link" to="/blog/neuroshiny">NeuroShiny</Link> came about.
        </p>
      </section>

      <section className="project-section">
        <h2 className="project-heading">Publications</h2>
        <ol className="publication-list">
          {publications.map((paper) => (
            <li key={paper.title}>
              <span className="publication-year">{paper.year}</span>
              <div>
                <a className="project-text-link" href={paper.href} target="_blank" rel="noopener noreferrer">{paper.title}</a>
                <p>
                  {paper.authors.split(ME)[0]}<strong>{ME}</strong>{paper.authors.split(ME)[1]}
                </p>
                <p><em>{paper.venue}</em>, {paper.details}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href={scholarProfile} target="_blank" rel="noopener noreferrer" className="project-link publication-scholar">
          View on Google Scholar
        </a>
      </section>
    </div>
  </main>
);

export default Research;
