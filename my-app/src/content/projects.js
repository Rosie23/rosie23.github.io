// Every project on /projects. Each entry also gets its own page at /projects/<slug>.
// Projects without an `image` show their Font Awesome `icon` instead.
export const projects = [
  {
    slug: 'wild-imaging',
    title: 'WILD Imaging',
    tagline: 'AI-enabled imaging for digital pathology',
    role: 'Co-founder: data analysis and modelling',
    status: 'Work in progress',
    image: '/img/projects/wild-logo.png',
    imageAlt: 'WILD Imaging logo',
    imageFit: 'contain',
    summary:
      'A company I co-founded, developing a fluorescence imaging platform for rapid analysis of unstained tissue.',
    intro: [
      'WILD Imaging is developing an AI-enabled fluorescence imaging platform for rapid, high-resolution analysis of unstained tissue.',
      'The aim is to turn tissue samples into information-rich digital images, supporting faster and more objective cancer triage without conventional H&E staining.',
    ],
    sections: [
      {
        title: 'What I do',
        text: ['I look after the data side of the company: image analysis and modelling for digital pathology.'],
        items: [
          { icon: 'fa-microscope', title: 'Image analysis', text: 'Processing and organising large tissue images so they are ready to analyse.' },
          { icon: 'fa-brain', title: 'Modelling', text: 'Building and testing machine learning models that help tell tumour from normal tissue.' },
          { icon: 'fa-chart-line', title: 'Evaluation', text: 'Checking model results against known diagnoses and reporting where they fall short.' },
        ],
      },
      {
        title: 'Where it is now',
        text: ['The platform is still in development, and the full company website is on its way.'],
      },
    ],
    tech: ['Python', 'Machine learning', 'Digital pathology', 'Image analysis'],
    links: [{ label: 'Visit WILD Imaging', href: 'https://www.wild-imaging.com/' }],
  },
  {
    slug: 'ask-baup',
    title: 'askBAUP',
    tagline: 'A chatbot for pathology webinars',
    role: 'Designer and developer',
    status: 'Work in progress',
    image: '/img/projects/ask-baup.jpg',
    imageAlt: 'askBAUP answering a question, with cited webinar links next to the video player',
    screenshot: true,
    summary:
      'Ask a pathology question and get a short, cited answer from recorded webinars, with the video ready to play at the right moment.',
    intro: [
      'The British Association of Urological Pathologists (BAUP) has a growing library of recorded webinars. They are full of expert advice, but finding the two minutes you need in a long talk is hard.',
      'askBAUP lets members ask a question in plain English. It finds the relevant moments across the webinars, writes a short answer, and links each point to the place in the video where it was said.',
    ],
    sections: [
      {
        title: 'How it works',
        items: [
          { icon: 'fa-closed-captioning', title: '1. Prepare', text: 'Webinar subtitles are corrected for misheard medical terms and cut into short, timestamped snippets.' },
          { icon: 'fa-magnifying-glass', title: '2. Search', text: 'Each question is matched to the most relevant snippets by meaning as well as by keyword.' },
          { icon: 'fa-quote-right', title: '3. Answer', text: 'A language model writes a brief answer using only those snippets, and cites each one.' },
          { icon: 'fa-circle-play', title: '4. Watch', text: 'Click a citation and the webinar plays from that moment, right beside the chat.' },
        ],
      },
      {
        title: 'Built to be checked',
        text: [
          'In medicine, a confident wrong answer is worse than no answer. askBAUP is told to use only the webinars, to say so when they do not cover a question, and not to give advice about individual patients.',
          'The video links come from the subtitle timings rather than from the AI, so members can always go back to what the speaker said.',
        ],
      },
    ],
    tech: ['R', 'Shiny', 'ragnar', 'ellmer', 'shinychat', 'DuckDB', 'OpenAI API'],
    note: 'askBAUP is for BAUP members, so there is no public demo.',
    links: [],
  },
  {
    slug: 'daily-path',
    title: 'DailyPath',
    tagline: 'A daily case for trainee pathologists',
    role: 'Designer and developer',
    status: 'Work in progress',
    icon: 'fa-calendar-check',
    summary:
      'A learning tool that gives trainee pathologists one slide a day to explore, mark up and diagnose.',
    intro: [
      'Pathologists learn by looking at a lot of slides. DailyPath turns that into a small daily habit: one case a day, in the browser.',
      'Trainees explore a zoomable slide, answer a few questions and outline any areas of tumour. Results are released at midnight, so everyone finds out together.',
    ],
    sections: [
      {
        title: 'Features',
        items: [
          { icon: 'fa-magnifying-glass-plus', title: 'Zoomable slides', text: 'Pan and zoom around a whole slide, much like using a microscope.' },
          { icon: 'fa-draw-polygon', title: 'Mark the tumour', text: 'Draw around areas of tumour and see how they compare with the answer.' },
          { icon: 'fa-spell-check', title: 'Forgiving marking', text: 'Typed answers allow for spelling slips and common abbreviations.' },
          { icon: 'fa-clock-rotate-left', title: 'Catch up', text: 'Missed a day? Cases from the past week stay open, with results straight away.' },
          { icon: 'fa-fire', title: 'Streaks', text: 'Personal progress and daily streaks help to keep the habit going.' },
        ],
      },
      {
        title: 'What is next',
        text: [
          'DailyPath is an early demo. Before trainees use it, the cases need checking by a pathologist, and the leaderboard needs a shared server behind it.',
        ],
      },
    ],
    tech: ['JavaScript', 'OpenSeadragon', 'Python', 'Cloudflare Workers'],
    note: 'The demo is private while the cases are being reviewed.',
    links: [],
  },
  {
    slug: 'acat-website',
    title: 'ACAT Website',
    tagline: 'A website for a cancer charity',
    role: 'Designer and developer',
    status: 'Live, work in progress',
    image: '/img/projects/acat-website.jpg',
    imageAlt: 'Home page of the Africa Cancer Action Trust website',
    summary:
      'The website for Africa Cancer Action Trust, a UK charity improving access to cancer diagnosis in Africa.',
    intro: [
      'Africa Cancer Action Trust (ACAT) is a UK charity that trains local healthcare workers in histopathology and supports a biopsy clinic in Uganda.',
      'I built the charity\'s website to explain that work, share its impact and make it easy to get involved. It is live, and I keep adding to it.',
    ],
    sections: [
      {
        title: 'What the site does',
        items: [
          { icon: 'fa-hand-holding-heart', title: 'Explains the work', text: 'Pages on pathology training, the biopsy clinic and the DaiDipper staining machine.' },
          { icon: 'fa-chart-pie', title: 'Shows the impact', text: 'Charts and trainee stories that show why early diagnosis matters.' },
          { icon: 'fa-book-open', title: 'Shares research', text: 'A publications section for the charity\'s research.' },
          { icon: 'fa-people-group', title: 'Invites people in', text: 'Ways to donate, volunteer and keep up with events.' },
        ],
      },
      {
        title: 'How it started',
        text: ['After a few lost battles with WordPress, I built the first version by hand in a weekend, with some help from AI. The full story is on my blog.'],
      },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    links: [
      { label: 'Visit the ACAT website', href: 'https://africacanceraction.org/' },
      { label: 'Shop for ACAT on Vinted', href: 'https://www.vinted.co.uk/member/3227774993-africacanceraction' },
      { label: 'Read the blog post', to: '/blog/acat-website' },
      { label: 'See the DaiDipper', to: '/blog/daidipper' },
    ],
  },
];
