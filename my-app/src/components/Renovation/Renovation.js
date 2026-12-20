import React from 'react';
import { reels, rentalRooms } from '../../content/renovation';
import ZoomableImage from '../Projects/ZoomableImage';
import '../Projects/Projects.css';
import './Renovation.css';

const Renovation = () => (
  <main className="project-page">
    <h1 className="page-title">DIY & Renovation</h1>
    <p className="project-lead">
      Not everything I build is made of code. I've renovated two houses, doing most of the work myself.
    </p>

    <section className="renovation-section">
      <h2 className="section-title">My 1950s house</h2>
      <p className="project-lead">My own home, renovated in a year with help from some of my family.</p>
      <div className="reel-grid">
        {reels.map((reel) => (
          <article key={reel.file} className="reel-card">
            <video
              controls
              playsInline
              preload="none"
              poster={`/img/renovation/${reel.file}.jpg`}
              src={`/img/renovation/${reel.file}.mp4`}
              aria-label={`${reel.title}: renovation video`}
            />
            <div className="reel-text">
              <h3>{reel.title}</h3>
              <p>{reel.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="renovation-section">
      <h2 className="section-title">A house to rent</h2>
      <p className="project-lead">
        A full renovation for my company, Taff Properties, to turn a tired house into a home for rent. Select any photo
        to enlarge it.
      </p>
      {rentalRooms.map((room) => (
        <article key={room.file} className="project-section room">
          <h3>{room.title}</h3>
          <p>{room.text}</p>
          <div className="room-photos">
            {['Before', 'After'].map((stage) => (
              <figure key={stage}>
                <ZoomableImage
                  src={`/img/renovation/rental/${room.file}-${stage.toLowerCase()}.jpg`}
                  alt={`${room.title} ${stage.toLowerCase()} the renovation`}
                />
                <figcaption className={`room-label room-label-${stage.toLowerCase()}`}>{stage}</figcaption>
              </figure>
            ))}
          </div>
        </article>
      ))}
    </section>
  </main>
);

export default Renovation;
