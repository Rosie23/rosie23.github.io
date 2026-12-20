import React, { useRef } from 'react';
import './Projects.css';

// An image that opens full screen. Close it with the button, the Escape key or a click anywhere.
const ZoomableImage = ({ src, alt }) => {
  const dialog = useRef(null);

  return (
    <>
      <button type="button" className="zoom-button" aria-label="Enlarge image" onClick={() => dialog.current.showModal()}>
        <img src={src} alt={alt} className="article-image" loading="lazy" />
      </button>
      <dialog ref={dialog} className="zoom-dialog" aria-label={alt} onClick={() => dialog.current.close()}>
        <button type="button" className="zoom-close">
          <i className="fas fa-xmark" aria-hidden="true"></i> Close
        </button>
        <img src={src} alt={alt} />
      </dialog>
    </>
  );
};

export default ZoomableImage;
