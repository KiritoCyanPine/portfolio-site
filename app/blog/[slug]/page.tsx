import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllPosts, getPost } from '@/lib/blog';
import ReadingTime from '@/app/components/blog/ReadingTime';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import rehypePrettyCode from 'rehype-pretty-code';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.frontmatter.title} - Blog`,
    description: post.frontmatter.description,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: 'article',
      publishedTime: post.frontmatter.date,
      authors: [post.frontmatter.author],
      tags: post.frontmatter.tags,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  // Custom MDX components for proper styling
  const components = {
    h1: (props: any) => (
      <h1
        className="text-4xl font-bold mt-8 mb-4 text-gray-900 dark:text-white"
        {...props}
      />
    ),
    h2: (props: any) => (
      <h2
        className="text-3xl font-bold mt-6 mb-3 text-gray-900 dark:text-white"
        {...props}
      />
    ),
    h3: (props: any) => (
      <h3
        className="text-2xl font-semibold mt-5 mb-2 text-gray-900 dark:text-white"
        {...props}
      />
    ),
    h4: (props: any) => (
      <h4
        className="text-xl font-semibold mt-4 mb-2 text-gray-800 dark:text-gray-200"
        {...props}
      />
    ),
    h5: (props: any) => (
      <h5
        className="text-lg font-semibold mt-3 mb-2 text-gray-800 dark:text-gray-200"
        {...props}
      />
    ),
    h6: (props: any) => (
      <h6
        className="text-base font-semibold mt-3 mb-2 text-gray-800 dark:text-gray-200"
        {...props}
      />
    ),
    p: (props: any) => (
      <p
        className="my-4 text-gray-700 dark:text-gray-300 leading-relaxed"
        {...props}
      />
    ),
    ul: (props: any) => (
      <ul
        className="my-4 ml-6 list-disc space-y-2 text-gray-700 dark:text-gray-300"
        {...props}
      />
    ),
    ol: (props: any) => (
      <ol
        className="my-4 ml-6 list-decimal space-y-2 text-gray-700 dark:text-gray-300"
        {...props}
      />
    ),
    li: (props: any) => <li className="leading-relaxed" {...props} />,
    a: (props: any) => (
      <a
        className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 underline underline-offset-2"
        target={props.href?.startsWith('http') ? '_blank' : undefined}
        rel={props.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        {...props}
      />
    ),
    code: (props: any) => {
      const isInline = !props.className;
      if (isInline) {
        return (
          <code
            className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-sm font-mono text-gray-800 dark:text-gray-200"
            {...props}
          />
        );
      }
      return <code {...props} />;
    },
    pre: (props: any) => (
      <pre
        className="my-6 overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
        {...props}
      />
    ),
    blockquote: (props: any) => (
      <blockquote
        className="my-6 border-l-4 border-blue-500 pl-4 italic text-gray-700 dark:text-gray-300"
        {...props}
      />
    ),
  };

  // MDX options with syntax highlighting
  const mdxOptions = {
    mdxOptions: {
      remarkPlugins: [],
      rehypePlugins: [
        [
          rehypePrettyCode as any,
          {
            theme: 'github-dark',
            keepBackground: true,
          },
        ],
      ],
    },
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Link */}
          <Link
            href="/blog"
            className="inline-flex items-center text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 mb-8 group"
          >
            <svg
              className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Blog
          </Link>

          {/* Post Header */}
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {post.frontmatter.title}
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
              {post.frontmatter.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <time dateTime={post.frontmatter.date}>
                {new Date(post.frontmatter.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <ReadingTime time={post.readingTime} />
              <span>•</span>
              <span>{post.frontmatter.author}</span>
            </div>

            {/* Tags */}
            {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {post.frontmatter.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blog/tag/${tag}`}
                    className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {/* Post Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <MDXRemote
              source={post.content}
              options={mdxOptions as any}
              components={components}
            />
          </div>

          {/* Post Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <Link
              href="/blog"
              className="inline-flex items-center text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 group"
            >
              <svg
                className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to all posts
            </Link>
          </footer>
        </article>
      </div>
      <Footer />
    </>
  );
}
