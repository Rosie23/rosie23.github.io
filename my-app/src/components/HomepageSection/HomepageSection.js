import React from 'react';
import { aboutMeContent } from '../../content/about-me';

const HomepageSection = () => {
  return (
    <div className="w-full bg-white">
      <div className="w-full max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row-reverse gap-8 items-start">
          <div className="w-full md:w-1/3">
            <img
              src="/img/bio-pic2.jpg"
              alt="Rosie smiling in front of a river, green hills and a waterfall"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          <div className="w-full md:w-2/3 space-y-4">
            <h2 className="section-title">{aboutMeContent.title}</h2>
            {aboutMeContent.mainText.map((paragraph, index) => (
              <p key={index} className="content-paragraph">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomepageSection;