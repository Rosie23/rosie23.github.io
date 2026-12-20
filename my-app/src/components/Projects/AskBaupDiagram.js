import React from 'react';

// Icons are Font Awesome characters (the font is loaded in public/index.html)
const steps = [
  { icon: '\uf03d', lines: ['Webinar', 'recording'] },
  { icon: '\uf20a', lines: ['Timestamped', 'subtitles'] },
  { icon: '\uf1c0', lines: ['Searchable', 'index'] },
  { icon: '\uf002', lines: ['Search for', 'relevant clips'] },
  { icon: '\uf544', lines: ['AI answers from', 'webinar text'] },
  { icon: '\uf144', lines: ['Links to the', 'exact moment'] },
];

const WIDTH = 138;
const HEIGHT = 92;
const left = (i) => 8 + (i % 3) * 163;
const top = (i) => (i < 3 ? 30 : 170);

const AskBaupDiagram = () => (
  <svg
    viewBox="0 0 480 270"
    role="img"
    aria-label="How askBAUP works. Preparing the webinars: a webinar recording is turned into timestamped subtitles, then a searchable index. Answering a question: askBAUP searches for relevant clips, AI writes an answer from the webinar text, and links go to the exact moment in the video."
    style={{ width: '100%', height: '100%', background: 'white' }}
  >
    <defs>
      <marker id="baup-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" fill="var(--medium-blue)" />
      </marker>
    </defs>

    <g fontSize="12" fontWeight="700" fill="var(--dark-blue)">
      <text x="8" y="20">Preparing the webinars</text>
      <text x="90" y="160">Answering a question</text>
    </g>

    <g stroke="var(--medium-blue)" strokeWidth="2.5" fill="none">
      {[0, 1, 3, 4].map((i) => (
        <path key={i} d={`M${left(i) + WIDTH + 3} ${top(i) + HEIGHT / 2} h19`} markerEnd="url(#baup-arrow)" />
      ))}
      <path d={`M${left(2) + WIDTH / 2} ${top(2) + HEIGHT + 2} V137 H${left(3) + WIDTH / 2} V167`} markerEnd="url(#baup-arrow)" />
    </g>

    {steps.map((step, i) => {
      const answering = i > 2;
      const centre = left(i) + WIDTH / 2;
      return (
        <g key={step.icon} textAnchor="middle" fill={answering ? 'white' : 'var(--dark-blue)'}>
          <rect
            x={left(i)}
            y={top(i)}
            width={WIDTH}
            height={HEIGHT}
            rx="10"
            fill={answering ? 'var(--dark-blue)' : 'var(--light-pink)'}
            stroke={answering ? 'var(--dark-blue)' : 'var(--light-blue)'}
            strokeWidth="1.5"
          />
          <text x={centre} y={top(i) + 36} fontSize="24" fontWeight="900" fontFamily="'Font Awesome 6 Free'">{step.icon}</text>
          <text fontSize="13.5" fontWeight="700">
            <tspan x={centre} y={top(i) + 60}>{step.lines[0]}</tspan>
            <tspan x={centre} y={top(i) + 77}>{step.lines[1]}</tspan>
          </text>
        </g>
      );
    })}
  </svg>
);

export default AskBaupDiagram;
