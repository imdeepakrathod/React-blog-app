import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFeaturedPosts } from '../../data/blogData';
import CategoryList from './CategoryList';
import ContentPlaceholder from '../common/ContentPlaceholder';

const FeaturedPosts = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate network request
    const loadPosts = async () => {
      try {
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        const posts = getFeaturedPosts();
        setFeaturedPosts(posts);
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading featured posts:', error);
        setIsLoading(false);
      }
    };
    
    loadPosts();
  }, []);
  
  if (isLoading) {
    return (
      <div className="featured-posts-container mb-2">
        <div className="loading-featured-posts">
          <ContentPlaceholder lines={1} type="title" />
          <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <div className="image-container" style={{ height: '400px' }}>
              <div className="image-buffer">
                <div className="loading-spinner"></div>
              </div>
            </div>
            <div>
              <div className="image-container" style={{ height: '195px', marginBottom: '10px' }}>
                <div className="image-buffer">
                  <div className="loading-spinner"></div>
                </div>
              </div>
              <div className="image-container" style={{ height: '195px' }}>
                <div className="image-buffer">
                  <div className="loading-spinner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (featuredPosts.length === 0) {
    return null;
  }
  
  // Get the first featured post for the large feature
  const mainFeature = featuredPosts[0];
  
  // Get the rest of the featured posts
  const secondaryFeatures = featuredPosts.slice(1);
  
  // Function to render a featured post
  const renderFeaturedPost = (post, isMain = false) => {
    const { id, title, excerpt, imageUrl, date, author, categories } = post;
    
    // Format the date for display
    const formattedDate = new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    return (
      <div className={`featured-post ${isMain ? 'main-feature' : 'secondary-feature'}`}>
        <Link to={`/post/${id}`}>
          <div className="featured-image" style={{ 
            backgroundImage: `url(${imageUrl})`,
            height: isMain ? '400px' : '250px',
            borderRadius: '8px',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '1.5rem',
              background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
              borderRadius: '0 0 8px 8px'
            }}>
              <CategoryList categories={categories} />
              
              <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>
                {title}
              </h2>
              
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <span>{formattedDate}</span> • <span>By {author}</span>
              </div>
              
              {isMain && (
                <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.5rem' }}>
                  {excerpt}
                </p>
              )}
            </div>
          </div>
        </Link>
      </div>
    );
  };
  
  return (
    <div className="featured-posts-container mb-2">
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
        {/* Main featured post */}
        {renderFeaturedPost(mainFeature, true)}
        
        {/* Secondary featured posts */}
        <div className="grid" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {secondaryFeatures.slice(0, 2).map(post => (
            <div key={post.id}>
              {renderFeaturedPost(post)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedPosts; 