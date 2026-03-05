export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  tags: string[];
  category: string;
  featured?: boolean;
  draft?: boolean;
  image?: string;
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
  readingTime: string;
}

export interface SearchIndex {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  excerpt: string;
}
