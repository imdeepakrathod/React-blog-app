import React, { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import FeaturedPosts from '../components/blog/FeaturedPosts';
import BlogGrid from '../components/blog/BlogGrid';
import SearchBar from '../components/blog/SearchBar';
import { getRecentPosts, getAllCategories, getAllTags } from '../data/blogData';
import { Link } from 'react-router-dom';
import ContentPlaceholder from '../components/common/ContentPlaceholder';

const HomePage = () => {
  const [recentPosts, setRecentPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setRecentPosts(getRecentPosts(6));
        setCategories(getAllCategories());
        setTags(getAllTags());
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading homepage data:', error);
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);
  
  return (
    <Layout>
      <div className="container">
        <section className="section">
          <FeaturedPosts />
        </section>
        
        <section className="section">
          <div className="grid grid-2" style={{ gridTemplateColumns: '1fr 300px', alignItems: 'start' }}>
            <div>
              <h2 className="mb-2">Recent Posts</h2>
              
              {isLoading ? (
                <div>
                  <div className="grid grid-3">
                    {[1, 2, 3, 4, 5, 6].map((index) => (
                      <div className="card" key={index}>
                        <div className="image-container" style={{ height: '200px' }}>
                          <div className="image-buffer">
                            <div className="loading-spinner"></div>
                          </div>
                        </div>
                        <div className="card-content">
                          <ContentPlaceholder lines={1} type="title" />
                          <ContentPlaceholder lines={3} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <BlogGrid posts={recentPosts} />
              )}
            </div>
            
            <div className="sidebar">
              <div className="card p-1 mb-2">
                <h3>Search</h3>
                <SearchBar />
              </div>
              
              <div className="card p-1 mb-2">
                <h3>Categories</h3>
                <div className="mt-1">
                  {isLoading ? (
                    <ContentPlaceholder lines={5} />
                  ) : (
                    categories.map((category, index) => (
                      <Link 
                        key={index} 
                        to={`/category/${encodeURIComponent(category)}`} 
                        className="category"
                      >
                        {category}
                      </Link>
                    ))
                  )}
                </div>
              </div>
              
              <div className="card p-1">
                <h3>Tags</h3>
                <div className="mt-1">
                  {isLoading ? (
                    <ContentPlaceholder lines={8} />
                  ) : (
                    tags.map((tag, index) => (
                      <Link 
                        key={index} 
                        to={`/tag/${encodeURIComponent(tag)}`} 
                        className="tag"
                      >
                        #{tag}
                      </Link>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default HomePage; 