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
        <div className="container section text-center">
          <h2>Category not found</h2>
          <p>The category you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="mt-2">
            Return to Home
          </button>
        </div>
      </Layout>
    );
  }
  
  return (
    <Layout>
      <div className="container section">
        <div className="mb-2">
          <h1>Category: {decodedCategory}</h1>
          <p>{posts.length} {posts.length === 1 ? 'post' : 'posts'} in this category</p>
        </div>
        
        <div className="mb-2">
          <h3>All Categories</h3>
          <div className="category-list mt-1">
            {allCategories.map((cat, index) => (
              <a 
                key={index}
                href={`/category/${encodeURIComponent(cat)}`}
                className={`category ${cat === decodedCategory ? 'active' : ''}`}
                style={cat === decodedCategory ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
        
        {posts.length > 0 ? (
          <BlogGrid posts={posts} />
        ) : (
          <div className="text-center p-2">
            <h3>No posts in this category</h3>
            <p>There are currently no posts in the {decodedCategory} category.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CategoryPage; 