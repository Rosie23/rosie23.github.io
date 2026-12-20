import React, { useState } from 'react';

// Shows the "before" photo; hovering with a mouse, or tapping, fades to "after"
const BeforeAfter = ({ room }) => {
  const [after, setAfter] = useState(false);
  const src = `/img/renovation/rental/${room.file}`;
  const onMouse = (value) => (event) => event.pointerType === 'mouse' && setAfter(value);

  return (
    <article className="room">
      <button
        type="button"
        className={`room-photo ${after ? 'show-after' : ''}`}
        aria-pressed={after}
        aria-label={`${room.title}: show the after photo`}
        onPointerEnter={onMouse(true)}
        onPointerLeave={onMouse(false)}
        onClick={() => setAfter(!after)}
      >
        <img src={`${src}-before.jpg`} alt="" loading="lazy" />
        <img src={`${src}-after.jpg`} alt="" loading="lazy" className="room-after" />
        <span className="room-label">{after ? 'After' : 'Before'}</span>
      </button>
      <div className="room-text">
        <h3>{room.title}</h3>
        <p>{room.text}</p>
      </div>
    </article>
  );
};

export default BeforeAfter;
