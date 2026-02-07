
export interface Artwork {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  date: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  coverImage: string;
}

export type ViewState = 'home' | 'gallery' | 'blog' | 'curate' | 'about';
