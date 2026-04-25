import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogGrid from '../components/blog/BlogGrid';
import { getPostsByCategory, getAllCategories } from '../data/blogData';

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const decodedCategory = category ? decodeURIComponent(category) : '';
  
  const posts = getPostsByCategory(decodedCategory);
  const allCategories = getAllCategories();
  
  // Check if the category exists
  const categoryExists = allCategories.includes(decodedCategory);
  
  // Scroll to top on mount and category change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);
  
  // If category doesn't exist, show a message
  if (!categoryExists) {
    return (
      <Layout>
        <div className="container mx-auto px-4 max-w-7xl py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Category not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">The category you're looking for doesn't exist.</p>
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
            Category: {decodedCategory}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category
          </p>
        </div>

        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">All Categories</h3>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat, index) => (
              <a
                key={index}
                href={`/category/${encodeURIComponent(cat)}`}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  cat === decodedCategory
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 dark:bg-[#2d2d44] text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white dark:hover:bg-primary'
                }`}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>

        {posts.length > 0 ? (
          <BlogGrid posts={posts} />
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No posts in this category</h3>
            <p className="text-gray-600 dark:text-gray-400">
              There are currently no posts in the {decodedCategory} category.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryPage;