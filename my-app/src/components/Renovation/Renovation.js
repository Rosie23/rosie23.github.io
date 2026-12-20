import React from 'react';
import { reels, rentalRooms } from '../../content/renovation';
import ReelGallery from './ReelGallery';
import BeforeAfter from './BeforeAfter';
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
      <ReelGallery reels={reels} />
    </section>

    <section className="renovation-section">
      <h2 className="section-title">A house to rent</h2>
      <p className="project-lead">
        A full renovation for my company, Taff Properties, to turn a tired house into a home for rent.
        <strong className="photo-hint">
          <span className="hint-hover">Hover over</span>
          <span className="hint-tap">Tap</span> a photo to see the after.
        </strong>
      </p>
      <div className="room-grid">
        {rentalRooms.map((room) => (
          <BeforeAfter key={room.file} room={room} />
        ))}
      </div>
    </section>
  </main>
);

export default Renovation;
