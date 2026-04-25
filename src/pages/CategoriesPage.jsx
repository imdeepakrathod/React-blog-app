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
      <div className="container">
        <h1>All Categories</h1>
        <p>Browse our content by category</p>
        
        <div className="grid grid-2">
          {categories.map(category => (
            <div key={category} className="card">
              <div className="card-content">
                <h2>{category}</h2>
                <p>{categoryCounts[category]} {categoryCounts[category] === 1 ? 'post' : 'posts'}</p>
                <div className="card-footer">
                  <Link to={`/category/${category}`} className="button">
                    View Posts
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default CategoriesPage; 