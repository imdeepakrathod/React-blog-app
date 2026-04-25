import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TagList from './TagList';
import CategoryList from './CategoryList';
import ImageWithLoader from '../common/ImageWithLoader';
import ContentPlaceholder from '../common/ContentPlaceholder';

const BlogCard = ({ post }) => {
  const { id, title, excerpt, imageUrl, date, author, categories, tags } = post;
  const [isLoading, setIsLoading] = useState(true);
  
  // Format the date for display
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Simulate content loading (would be real data loading in a production app)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  
  if (isLoading) {
    return (
      <div className="card">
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
    );
  }
  
  return (
    <div className="card">
      <Link to={`/post/${id}`}>
        <ImageWithLoader 
          src={imageUrl} 
          alt={title} 
          className="card-image"
        />
      </Link>
      
      <div className="card-content" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 200px)' }}>
        <CategoryList categories={categories} />
        
        <h3>
          <Link to={`/post/${id}`}>{title}</Link>
        </h3>
        
        <div className="post-meta">
          <span>{formattedDate}</span> • <span>By {author}</span>
        </div>
        
        <p className="card-excerpt" style={{ flexGrow: 1, marginBottom: '15px' }}>{excerpt}</p>
        
        <div style={{ marginTop: 'auto' }}>
          <Link to={`/post/${id}`} className="button">
            Read More
          </Link>
        </div>
      </div>
      
      <div className="card-footer">
        <TagList tags={tags} />
      </div>
    </div>
  );
};

export default BlogCard; 