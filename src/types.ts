export type CategorySlug =
  | 'All'
  | 'Business'
  | 'Technology'
  | 'Lifestyle'
  | 'Finance'
  | 'Digital Marketing'
  | 'Tutorials';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  pullQuote?: {
    text: string;
    attribution: string;
  };
}

export interface Author {
  name: string;
  role: string;
  bio: string;
  initials: string;
  location: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: Exclude<CategorySlug, 'All'>;
  subCategory: string;
  author: Author;
  publishedAt: string;
  archiveMonth: string; // e.g., "December 2026"
  readingTime: number;
  views: number;
  image: string;
  imageCaption: string;
  featured: boolean;
  sliderOrder?: number;
  popular?: boolean;
  trending?: boolean;
  recommended?: boolean;
  tags: string[];
  sections: ArticleSection[];
}

export interface CommentItem {
  id: string;
  articleId: string;
  authorName: string;
  email: string;
  content: string;
  createdAt: string;
  likes: number;
  isReply?: boolean;
  replyTo?: string;
}

export type StaticPageId =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'disclaimer'
  | 'terms';

export type ActiveView =
  | { type: 'home' }
  | { type: 'article'; articleId: string }
  | { type: 'page'; pageId: StaticPageId };

export interface NavDropdownItem {
  label: string;
  category: Exclude<CategorySlug, 'All'>;
  subCategory?: string;
}

export interface NavItem {
  label: string;
  category?: CategorySlug;
  pageId?: StaticPageId;
  dropdown?: NavDropdownItem[];
}
