import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { blogPosts } from '../data/blogData';

const CategoriesPage = () => {
  // Extract all unique categories from blog posts
  const allCategories = new Set();
  blogPosts.forEach(post => {
    post.categories.forEach(category => allCategories.add(category));
  });
  
  // Convert Set to Array and sort alphabetically
  const categories = Array.from(allCategories).sort();
  
  // Count posts in each category
  const categoryCounts = categories.reduce((acc, category) => {
    const count = blogPosts.filter(post => post.categories.includes(category)).length;
    return { ...acc, [category]: count };
  }, {});

  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">All Categories</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">Browse our content by category</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(category => (
            <div key={category} className="bg-white dark:bg-[#252542] rounded-lg shadow-md p-6 flex flex-col">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{category}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
                {categoryCounts[category]} {categoryCounts[category] === 1 ? 'post' : 'posts'}
              </p>
              <Link
                to={`/category/${category}`}
                className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors text-center"
              >
                View Posts
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriesPage;