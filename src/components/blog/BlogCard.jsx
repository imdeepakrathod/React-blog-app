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
      <div className="bg-white dark:bg-[#252542] rounded-lg shadow-md overflow-hidden">
        <div className="h-48 bg-gray-200 dark:bg-gray-700 animate-pulse" />
        <div className="p-4 space-y-3">
          <ContentPlaceholder lines={1} type="title" />
          <ContentPlaceholder lines={3} />
        </div>
      </div>
    );
  }
  
  return (
    <article className="bg-white dark:bg-[#252542] rounded-lg shadow-md overflow-hidden flex flex-col h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/post/${id}`} className="block">
        <ImageWithLoader 
          src={imageUrl} 
          alt={title} 
          className="w-full h-48 object-cover"
        />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <CategoryList categories={categories} />
        
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-2 mb-2">
          <Link to={`/post/${id}`} className="hover:text-primary transition-colors">
            {title}
          </Link>
        </h3>
        
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          <span>{formattedDate}</span> • <span>By {author}</span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 line-clamp-3 flex-grow mb-4">{excerpt}</p>
        
        <Link
          to={`/post/${id}`}
          className="inline-block px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors self-start"
        >
          Read More
        </Link>
      </div>
      
      <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700">
        <TagList tags={tags} />
      </div>
    </article>
  );
};

export default BlogCard; 