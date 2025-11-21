export interface Article {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  year: number;
  url: string;
  tags: string[];
}

const MOCK_ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Quantum Entanglement in Neural Networks',
    authors: ['Dr. A. Einstein', 'Dr. R. Feynman'],
    abstract: 'Exploring the potential of quantum computing principles applied to deep learning architectures for enhanced pattern recognition.',
    year: 2024,
    url: '#',
    tags: ['Quantum Computing', 'AI', 'Physics']
  },
  {
    id: '2',
    title: 'Sustainable Energy Harvesting from Ambient Radio Waves',
    authors: ['M. Curie', 'N. Tesla'],
    abstract: 'A novel approach to gathering energy from background electromagnetic radiation to power low-energy IoT devices.',
    year: 2023,
    url: '#',
    tags: ['Energy', 'IoT', 'Sustainability']
  },
  {
    id: '3',
    title: 'The Ethics of Autonomous Synthetic Biology',
    authors: ['J. Doudna', 'E. Charpentier'],
    abstract: 'Discussing the moral implications and safety frameworks required for self-replicating synthetic biological systems.',
    year: 2025,
    url: '#',
    tags: ['Bioethics', 'Synthetic Biology', 'Future']
  },
  {
    id: '4',
    title: 'Holographic Data Storage: The Next Petabyte Frontier',
    authors: ['D. Gabor', 'S. Hawking'],
    abstract: 'Advancements in volumetric storage techniques allowing for petabyte-scale data retention in crystal lattices.',
    year: 2024,
    url: '#',
    tags: ['Data Storage', 'Holography', 'Tech']
  },
  {
    id: '5',
    title: 'Neural Lace: Direct Brain-Computer Interfaces',
    authors: ['E. Musk', 'G. Newell'],
    abstract: 'Clinical trials and latency analysis of next-generation invasive and non-invasive BCI technologies.',
    year: 2026,
    url: '#',
    tags: ['Neuroscience', 'BCI', 'Cybernetics']
  }
];

export const searchArticles = async (query: string): Promise<Article[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (!query) {
        resolve([]);
        return;
      }
      const lowerQuery = query.toLowerCase();
      const results = MOCK_ARTICLES.filter(article => 
        article.title.toLowerCase().includes(lowerQuery) ||
        article.abstract.toLowerCase().includes(lowerQuery) ||
        article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
      resolve(results);
    }, 800); // Simulate network delay
  });
};
