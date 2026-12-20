import React from 'react';
import './Page.css';

// Default page layout: a pink header, then full-width sections that alternate white and pink.
// Pass `header` to replace the title and intro, `centered` to centre text, `wide` for wide content.
export const Page = ({ title, intro, header, centered, wide, children }) => (
  <main className={`page ${centered ? 'page-centered' : ''} ${wide ? 'page-wide' : ''}`}>
    <header className="page-top">
      <div className="page-inner">
        {header || (
          <>
            <h1 className="page-title">{title}</h1>
            <p className="page-intro">{intro}</p>
          </>
        )}
      </div>
    </header>
    {children}
  </main>
);

// Sections must be direct children of Page for the colours to alternate
export const PageSection = ({ title, children }) => (
  <section className="page-section">
    <div className="page-inner">
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </div>
  </section>
);
