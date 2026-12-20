import React, { useState } from 'react';

const path = '/img/renovation/';

// One large reel, with previews to switch between them
const ReelGallery = ({ reels }) => {
  const [selected, setSelected] = useState(0);
  const [started, setStarted] = useState(false);
  const reel = reels[selected];

  const choose = (index) => {
    setSelected(index);
    setStarted(true);
  };

  return (
    <div className="reel-gallery">
      <div className="reel-previews">
        {reels.map((item, index) => (
          <button
            key={item.file}
            type="button"
            className={`reel-preview ${index === selected ? 'selected' : ''}`}
            aria-label={`Play ${item.title}`}
            aria-pressed={index === selected}
            onClick={() => choose(index)}
          >
            <img src={`${path}${item.file}.jpg`} alt="" />
          </button>
        ))}
      </div>
      <video
        key={reel.file}
        controls
        playsInline
        autoPlay={started}
        preload="none"
        poster={`${path}${reel.file}.jpg`}
        src={`${path}${reel.file}.mp4`}
        aria-label={`${reel.title}: renovation video`}
      />
      <div className="reel-text">
        <h3>{reel.title}</h3>
        <p>{reel.text}</p>
      </div>
    </div>
  );
};

export default ReelGallery;
