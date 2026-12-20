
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

export const publications: Publication[] = [];
export const urlFor = (item: Publication) => labUrl + item.slug + '/';
export const time = (seconds:number) => [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
