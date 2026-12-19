import { atlasId } from '../insights';
import { archive } from '../components/atlas/archive';

export const labPublished = true;
export const showLab = import.meta.env.DEV || labPublished;
export const labUrl = '/visual-lab/';
export const description = 'Exploring artificial intelligence, machine learning, data science and scientific concepts through animated films, interactive visualizations and visual storytelling.';
export const categories = [
  'Research Films', 'Artificial Intelligence', 'Machine Learning', 'Data Science & Statistics',
  'Explainable & Trustworthy AI', 'Healthcare AI', 'Emerging Technologies', 'Interactive Visualizations',
] as const;
type Link = {label: string; href: string};
export type Publication = {
  slug: string;
  title: string;
  summary: string;
  categories: (typeof categories)[number][];
  topics: string[];
  notes: string[];
  links: Link[];
  related: string[];
  credit?: string;
  image?: string;
  preview?: 'map' | 'thresholds';
  experiment?: Link;
  film?: {
    src: string;
    poster: string;
    captions: string;
    transcript: string;
    duration: number;
    specs: string;
    uploaded: string;
    chapters?: [number,string][];
  };
};
const article = `/insights/${atlasId}/`;
const links = [
  { label: 'Beyond Accuracy: Where Do Neural Networks Fail?', href: article },
  { label: 'Research manuscript', href: 'https://github.com/nazishatta/fall-2026-group5/blob/main/research_paper/Latex/neurocomputing_paper.pdf' },
  { label: 'Code and experimental results', href: 'https://doi.org/10.5281/zenodo.24875729' },
];
const credit = 'Post-Training Analysis and Novelty Detection Using Neural Network Self-Organizing Maps — Fyrooz Anika Khan, Nazish Atta and Amir Hossein Jafari. Data Science Program, The George Washington University.';

export const publications: Publication[] = [
  {
    slug: 'nnsom',
    title: 'NNSOM — Understanding Neural Network Errors',
    summary: 'A neural network reads a handwritten nine as a four with 99.9% confidence. Follow that mistake through 84 learned features to a neighborhood of similar images.',
    categories: ['Research Films','Machine Learning','Explainable & Trustworthy AI'],
    topics: ['Explainable AI','Trustworthy AI','Self-Organizing Maps','Neural Networks','Novelty Detection'],
    film: {
      src: '/research-media/film.mp4', poster: '/research-media/cover.webp',
      captions: '/research-media/captions.vtt', transcript: archive().transcript,
      duration: 60, specs: '1920 × 1080 · 60 FPS', uploaded: '2026-12-19',
      chapters: [[0,'The nine'],[6,'Features'],[15,'The map'],[28,'Hotspots'],[41,'Novelty'],[49,'Retraining']],
    },
    notes: [
      'The classifier achieved 99.18% accuracy on the MNIST test set. On a separate validation set, 92 of 10,500 images were misclassified. The opening nine landed in unit 37, where three of seventeen predictions were wrong.',
      'The film illustrates how a fixed classifier supplies features to a self-organizing map. The particle paths and distances are schematic. The 225 map cells show measured validation results.',
      'In the far-novelty experiment, distance to the closest prototype scored 0.981 AUROC for distinguishing MNIST validation images from 26,032 Street View House Numbers test images. AUROC measures ranking across thresholds. Energy scored higher at 0.9998.',
      'Across five training seeds, average MNIST hotspot test error fell from 11.4% with standard training to 7.8% with SOM-guided augmentation. The advantage over random augmentation remained inconclusive.',
    ],
    credit, links, related: ['error-atlas','novelty-detection'],
  },
  {
    slug: 'error-atlas', title: 'Error Atlas', preview: 'map',
    categories: ['Interactive Visualizations','Machine Learning','Explainable & Trustworthy AI'],
    topics: ['Error analysis','Self-Organizing Maps'],
    summary: 'Explore 225 map units. Switch from digits to clothing and see where the classifier makes mistakes.',
    experiment: {label:'Explore the Error Atlas',href:article+'#map'},
    notes: ['Start at unit 37. Compare the error rate with the number of images supporting it. A cell with just two observations can look alarming after a single mistake.',
      'Eleven selected cells contain 34 of 92 MNIST validation errors. The map preview highlights these cells in amber. The study also tested concentration on separate validation half-splits to account for hotspot selection.'],
    credit, links, related: ['nnsom','novelty-detection'],
  },
  {
    slug: 'novelty-detection', title: 'Novelty Detection Laboratory', preview: 'thresholds',
    categories: ['Interactive Visualizations','Data Science & Statistics','Explainable & Trustworthy AI'],
    topics: ['Novelty Detection','Distribution shift'],
    summary: 'Choose a threshold and compare the unfamiliar images detected with the familiar ones flagged by mistake.',
    experiment: {label:'Compare novelty detectors',href:article+'#novelty'},
    notes: ['The five measured thresholds in the preview come from the MNIST experiment. Teal bars show the share of street numbers detected. Lavender dots show false alarms on familiar images.',
      'At the 95th percentile of training distances, the detector caught 96.17% of street numbers using MNIST as its reference. With Fashion-MNIST as the reference it caught only 3.04%. Similar false alarm rates can hide very different detection behavior.'],
    credit, links: [{label:'Adjust the detection threshold',href:article+'#threshold'},...links], related: ['nnsom','error-atlas'],
  },
];
export const urlFor = (item: Publication) => labUrl + item.slug + '/';
export const time = (seconds:number) => [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
