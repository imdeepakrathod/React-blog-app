import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { blogPosts } from '../data/blogData';

const TagsPage = () => {
  // Extract all unique tags from blog posts
  const allTags = new Set();
  blogPosts.forEach(post => {
    post.tags.forEach(tag => allTags.add(tag));
  });
  
  // Convert Set to Array and sort alphabetically
  const tags = Array.from(allTags).sort();
  
  // Count posts for each tag
  const tagCounts = tags.reduce((acc, tag) => {
    const count = blogPosts.filter(post => post.tags.includes(tag)).length;
    return { ...acc, [tag]: count };
  }, {});

  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">All Tags</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Browse our content by tag</p>

        <div className="flex flex-wrap gap-3 mb-12">
          {tags.map(tag => (
            <Link
              key={tag}
              to={`/tag/${tag}`}
              className="px-4 py-2 bg-gray-100 dark:bg-[#2d2d44] text-gray-700 dark:text-gray-300 rounded-full hover:bg-primary hover:text-white dark:hover:bg-primary transition-colors"
              style={{
                fontSize: `${Math.max(0.875, Math.min(1.25, 0.875 + (tagCounts[tag] / 20)))}rem`
              }}
            >
              {tag} ({tagCounts[tag]})
            </Link>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Popular Tags</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tags
            .sort((a, b) => tagCounts[b] - tagCounts[a])
            .slice(0, 6)
            .map(tag => (
              <div key={tag} className="bg-white dark:bg-[#252542] rounded-lg shadow-md p-6 flex flex-col">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{tag}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
                  {tagCounts[tag]} {tagCounts[tag] === 1 ? 'post' : 'posts'}
                </p>
                <Link
                  to={`/tag/${tag}`}
                  className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors text-center"
                >
                  View Posts
                </Link>
              </div>
            ))
          }
        </div>
      </div>
    </Layout>
  );
};

export default TagsPage;