import { BlogPost, SearchIndex } from '@/types/blog';
import { getAllPosts } from './blog';

/**
 * Generate a search index from all blog posts
 */
export function generateSearchIndex(): SearchIndex[] {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    tags: post.frontmatter.tags || [],
    // Create a searchable excerpt (first 500 chars of content, stripped of markdown)
    excerpt: post.content
      .replace(/[#*`\[\]]/g, '') // Remove markdown syntax
      .replace(/\n/g, ' ') // Replace newlines with spaces
      .slice(0, 500),
  }));
}
