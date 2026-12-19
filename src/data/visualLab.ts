import { atlasId } from '../insights';

export const labPublished = true;
export const showLab = import.meta.env.DEV || labPublished;
export const labUrl = '/visual-lab/';
const article = `/insights/${atlasId}/`;

type Film = {
  title: string;
  summary: string;
  category: string;
  duration: string;
  article?: { href: string; label: string };
  media: { kind: 'nnsom' } | { kind: 'video'; src: string; poster: string; captions: string } | { kind: 'youtube'; videoId: string };
};

export const films: Film[] = [{
  title: 'Where Do Accurate CNNs Fail?',
  summary: 'A handwritten nine becomes a four in the eyes of a neural network. Follow that single mistake through 84 learned features and onto a map of 225 cells to see where other errors cluster.',
  category: 'Research film',
  duration: '01:00',
  article: { href: article, label: 'Read Beyond Accuracy' },
  media: { kind: 'nnsom' },
}];

export const experiments: { title: string; summary: string; href: string; visual?: 'map' | 'thresholds' }[] = [
  { title: 'Error Atlas', summary: 'Inspect the nine in unit 37, then switch datasets to see where the clothing classifier struggles.', href: article + '#map', visual: 'map' },
  { title: 'Novelty Detection Laboratory', summary: 'Compare detectors and adjust the threshold to see how many unfamiliar images slip through.', href: article + '#novelty', visual: 'thresholds' },
];
