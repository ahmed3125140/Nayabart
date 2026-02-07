
import { Artwork, BlogPost } from './types';

export const ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: 'Crimson Whispers',
    description: 'A study of abstract emotions through deep red textures and golden leaf accents.',
    imageUrl: 'https://picsum.photos/seed/art1/800/1000',
    category: 'Abstract',
    date: '2024-01-15'
  },
  {
    id: '2',
    title: 'The Silent Forest',
    description: 'Impressionist depiction of a winter morning in the northern woods.',
    imageUrl: 'https://picsum.photos/seed/art2/800/800',
    category: 'Landscape',
    date: '2024-02-10'
  },
  {
    id: '3',
    title: 'Ethereal Gaze',
    description: 'Portrait exploring the duality of human nature using charcoal and watercolor.',
    imageUrl: 'https://picsum.photos/seed/art3/800/1200',
    category: 'Portrait',
    date: '2024-03-05'
  },
  {
    id: '4',
    title: 'Urban Solitude',
    description: 'Cyberpunk inspired digital painting of a lonely street corner.',
    imageUrl: 'https://picsum.photos/seed/art4/1000/700',
    category: 'Digital',
    date: '2024-03-20'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Finding Inspiration in the Mundane',
    excerpt: 'How a simple walk in the park sparked a whole series of abstract paintings.',
    content: 'Full content here about finding inspiration...',
    date: 'March 12, 2024',
    coverImage: 'https://picsum.photos/seed/blog1/1200/600'
  },
  {
    id: '2',
    title: 'My Digital Workflow for 2024',
    excerpt: 'Exploring the new brushes and techniques I have integrated into my digital art.',
    content: 'Full content here about digital tools...',
    date: 'February 28, 2024',
    coverImage: 'https://picsum.photos/seed/blog2/1200/600'
  }
];
