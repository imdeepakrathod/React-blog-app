import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogGrid from '../components/blog/BlogGrid';
import { getPostsByTag, getAllTags } from '../data/blogData';

const TagPage = () => {
  const { tag } = useParams();
  const navigate = useNavigate();
  const decodedTag = tag ? decodeURIComponent(tag) : '';
  
  const posts = getPostsByTag(decodedTag);
  const allTags = getAllTags();
  
  // Check if the tag exists
  const tagExists = allTags.includes(decodedTag);
  
  // Scroll to top on mount and tag change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tag]);
  
  // If tag doesn't exist, show a message
  if (!tagExists) {
    return (
      <Layout>
        <div className="container mx-auto px-4 max-w-7xl py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Tag not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">The tag you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
          >
            Return to Home
          </button>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Tag: #{decodedTag}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} with this tag
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            {allTags.map((t, index) => (
              <Link
                key={index}
                to={`/tag/${encodeURIComponent(t)}`}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  t === decodedTag
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-[#2d2d44] text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white dark:hover:bg-primary'
                }`}
              >
                #{t}
              </Link>
            ))}
          </div>
        </div>

        {posts.length > 0 ? (
          <BlogGrid posts={posts} />
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No posts with this tag</h3>
            <p className="text-gray-600 dark:text-gray-400">
              There are currently no posts with the #{decodedTag} tag.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TagPage;