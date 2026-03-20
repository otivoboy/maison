import { PlaceHolderImages } from '@/lib/placeholder-images';

export type NewsCategory = 'all' | 'culture' | 'sustainability' | 'business' | 'awards';

export interface NewsArticle {
  id: string;
  titleKey: string;
  excerptKey: string;
  date: string;
  category: NewsCategory;
  categoryDisplayKey: string;
  image: string;
  imageHint: string;
  readTime: number;
  contentKey: string;
}

export const newsData: NewsArticle[] = [
  { 
    id: 'new-exhibition-opens-at-paris-gallery', 
    titleKey: 'blog_article1_title',
    excerptKey: 'blog_article1_excerpt',
    date: '2024-11-15', 
    category: 'culture', 
    categoryDisplayKey: 'news_category_culture',
    image: PlaceHolderImages.find(p => p.id === 'news-exhibition')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-exhibition')!.imageHint, 
    readTime: 5,
    contentKey: 'blog_article1_content'
  },
  { 
    id: 'sustainability-report-carbon-neutral-by-2030', 
    titleKey: 'blog_article2_title',
    excerptKey: 'blog_article2_excerpt',
    date: '2024-10-20', 
    category: 'sustainability', 
    categoryDisplayKey: 'news_category_sustainability',
    image: PlaceHolderImages.find(p => p.id === 'news-sustainability')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-sustainability')!.imageHint, 
    readTime: 8,
    contentKey: 'blog_article2_content'
  },
  { 
    id: 'maison-collective-named-best-employer', 
    titleKey: 'blog_article3_title',
    excerptKey: 'blog_article3_excerpt',
    date: '2024-09-10', 
    category: 'awards', 
    categoryDisplayKey: 'news_category_awards',
    image: PlaceHolderImages.find(p => p.id === 'news-employer')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-employer')!.imageHint, 
    readTime: 4,
    contentKey: 'blog_article3_content'
  },
  { 
    id: 'expanding-into-asian-markets', 
    titleKey: 'blog_article4_title',
    excerptKey: 'blog_article4_excerpt',
    date: '2024-08-05', 
    category: 'business', 
    categoryDisplayKey: 'news_category_business',
    image: PlaceHolderImages.find(p => p.id === 'news-expansion')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-expansion')!.imageHint, 
    readTime: 6,
    contentKey: 'blog_article4_content'
  },
  { 
    id: 'heritage-craft-initiative-launches', 
    titleKey: 'blog_article5_title',
    excerptKey: 'blog_article5_excerpt',
    date: '2024-07-12', 
    category: 'culture', 
    categoryDisplayKey: 'news_category_culture',
    image: PlaceHolderImages.find(p => p.id === 'news-heritage')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-heritage')!.imageHint, 
    readTime: 7,
    contentKey: 'blog_article5_content'
  },
  { 
    id: 'record-financial-results', 
    titleKey: 'blog_article6_title',
    excerptKey: 'blog_article6_excerpt',
    date: '2024-06-18', 
    category: 'business', 
    categoryDisplayKey: 'news_category_business',
    image: PlaceHolderImages.find(p => p.id === 'news-financials')!.imageUrl, 
    imageHint: PlaceHolderImages.find(p => p.id === 'news-financials')!.imageHint, 
    readTime: 5,
    contentKey: 'blog_article6_content'
  },
];
