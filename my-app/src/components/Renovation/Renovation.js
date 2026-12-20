import React from 'react';
import '../Projects/Projects.css';
import './Renovation.css';

// Videos and their preview images live in public/img/renovation/<file>.mp4 and .jpg
const reels = [
  {
    file: 'kitchen',
    title: 'The kitchen',
    text: 'From bare walls and rubble to a working kitchen, with a tiled splashback, wooden worktops and a lot of floor tiles. Trust the process!',
  },
  {
    file: 'bathroom',
    title: 'The bathroom',
    text: 'Goodbye pink walls. I stripped the room back to its frame, then built it up again with a new walk-in shower.',
  },
  {
    file: 'chimney',
    title: 'Chimney flue demolition',
    text: 'Taking out the old fireplace and lowering the metal flue, one heavy section at a time.',
  },
  {
    file: 'plasterboarding',
    title: 'Plasterboarding',
    text: 'You think boarding the walls will be an easy job... then 1,000 kg of plasterboard turns up.',
  },
];

const Renovation = () => (
  <main className="project-page">
    <h1 className="page-title">Home Renovation</h1>
    <p className="project-lead">
      Not everything I build is made of code. I renovated my 1950s house in a year, doing most of the work myself with
      help from some of my family.
    </p>

    <div className="reel-grid">
      {reels.map((reel) => (
        <article key={reel.file} className="reel-card">
          <video
            controls
            playsInline
            preload="none"
            poster={`/img/renovation/${reel.file}.jpg`}
            src={`/img/renovation/${reel.file}.mp4`}
            aria-label={`${reel.title}: renovation video, no sound`}
          />
          <div className="reel-text">
            <h2>{reel.title}</h2>
            <p>{reel.text}</p>
          </div>
        </article>
      ))}
    </div>
  </main>
);

export default Renovation;
