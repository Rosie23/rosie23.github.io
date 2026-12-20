const scholar = 'https://scholar.google.com/citations?user=8KZlHuQAAAAJ&hl=en';
const scholarEntry = (id) =>
  `https://scholar.google.com/citations?view_op=view_citation&hl=en&user=8KZlHuQAAAAJ&citation_for_view=8KZlHuQAAAAJ:${id}`;

export const scholarProfile = scholar;

// Newest first
export const publications = [
  {
    title: 'Using organoids to study human brain development and evolution',
    authors: 'Wai-Kit Chan, Rana Fetit, Rosie Griffiths, Helen Marshall, John O. Mason, David J. Price',
    venue: 'Developmental Neurobiology',
    details: '81(5), 608-622',
    year: 2021,
    href: 'https://doi.org/10.1002/dneu.22819',
  },
  {
    title: 'Cerebral organoids as tools to identify the developmental roots of autism',
    authors: 'Wai Kit Chan, Rosie Griffiths, David J. Price, John O. Mason',
    venue: 'Molecular Autism',
    details: '11, 58',
    year: 2020,
    href: 'https://doi.org/10.1186/s13229-020-00360-3',
  },
  {
    title: 'The Transcription Factor-microRNA Regulatory Network during hESC-chondrogenesis',
    authors: 'Rosie Griffiths, Steven Woods, Aixin Cheng, Ping Wang, Sam Griffiths-Jones, Matthew Ronshaugen, Susan J. Kimber',
    venue: 'Scientific Reports',
    details: '10, 4744',
    year: 2020,
    href: 'https://doi.org/10.1038/s41598-020-61734-4',
  },
  {
    title: 'A community-based public engagement with health experiment: Using English for speakers of other languages (ESOL) classes to empower immigrant communities with science',
    authors: 'Indira Mclean, Marianne Rushton, Rosie Griffiths, Maria Giovanna Lizio, Emily Dawson, Sheena Cruickshank',
    venue: 'Research for All',
    details: '2(1)',
    year: 2018,
    href: 'https://doi.org/10.18546/rfa.02.1.12',
  },
  {
    title: 'MicroRNA regulation of chondrogenesis in human embryonic stem cells',
    authors: 'Rosie Griffiths',
    venue: 'PhD thesis',
    details: 'University of Manchester',
    year: 2017,
    href: scholarEntry('u-x6o8ySG0sC'),
  },
  {
    title: 'MicroRNA regulation of human embryonic stem cells differentiation to chondrocytes',
    authors: 'Rosie Griffiths, A. Cheng, M. Ronshaugen, S. J. Kimber',
    venue: 'International Journal of Experimental Pathology',
    details: '95(3), A38',
    year: 2014,
    href: scholarEntry('d1gkVwhDpl0C'),
  },
  {
    title: 'Caveolin-1 in renal cell carcinoma promotes tumour cell invasion, and in co-operation with pERK predicts metastases in patients with clinically confined disease',
    authors: 'Lee Campbell, Ghaith Al-Jayyoussi, Robert Gutteridge, Nigel Gumbleton, Rosie Griffiths, Simon Gumbleton, Mathew W. Smith, David F. R. Griffiths, Mark Gumbleton',
    venue: 'Journal of Translational Medicine',
    details: '11, 255',
    year: 2013,
    href: 'https://doi.org/10.1186/1479-5876-11-255',
  },
];
