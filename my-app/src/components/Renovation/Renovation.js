import React from 'react';
import { reels, rentalRooms } from '../../content/renovation';
import { Page, PageSection } from '../Page/Page';
import ReelGallery from './ReelGallery';
import BeforeAfter from './BeforeAfter';
import '../Projects/Projects.css';
import './Renovation.css';

const Renovation = () => (
  <Page
    title="DIY & Renovation"
    intro="Not everything I build is made of code. I've renovated two houses, doing most of the work myself."
  >
    <PageSection title="My 1950s house">
      <p className="project-lead">My own home, renovated in a year with help from some of my family.</p>
      <ReelGallery reels={reels} />
    </PageSection>

    <PageSection title="A house to rent">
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
    </PageSection>
  </Page>
);

export default Renovation;
