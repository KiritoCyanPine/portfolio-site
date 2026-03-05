'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { SearchIndex } from '@/types/blog';

interface BlogSearchProps {
  searchIndex: SearchIndex[];
}

export default function BlogSearch({ searchIndex }: BlogSearchProps) {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Configure Fuse.js for fuzzy search
  const fuse = useMemo(() => {
    if (searchIndex.length === 0) return null;

    return new Fuse(searchIndex, {
      keys: ['title', 'description', 'tags', 'excerpt'],
      threshold: 0.3,
      includeScore: true,
    });
  }, [searchIndex]);

  // Search results
  const results = useMemo(() => {
    if (!fuse || !query.trim()) return [];
    return fuse.search(query).map((result) => result.item);
  }, [fuse, query]);

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          placeholder="Search blog posts..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowResults(true);
          }}
          onFocus={() => setShowResults(true)}
          className="w-full px-4 py-3 pl-12 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {/* Search Results Dropdown */}
      {showResults && query.trim() && (
        <>
          {/* Backdrop to close dropdown */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowResults(false)}
          />

          {/* Results */}
          <div className="absolute z-20 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-96 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-4 text-center text-gray-600 dark:text-gray-400">
                No results found for &ldquo;{query}&rdquo;
              </div>
            ) : (
              <div className="py-2">
                {results.map((result) => (
                  <Link
                    key={result.slug}
                    href={`/blog/${result.slug}`}
                    onClick={() => {
                      setShowResults(false);
                      setQuery('');
                    }}
                    className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {result.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {result.description}
                    </p>
                    {result.tags.length > 0 && (
                      <div className="flex gap-2 mt-2">
                        {result.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs text-blue-500 dark:text-blue-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
