import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { blogPosts, getRecentPosts } from '../data/blogData';
import CategoryList from '../components/blog/CategoryList';
import TagList from '../components/blog/TagList';
import BlogCard from '../components/blog/BlogCard';
import ImageWithLoader from '../components/common/ImageWithLoader';
import ContentPlaceholder from '../components/common/ContentPlaceholder';

const SinglePostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Fetch post data
  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        const foundPost = blogPosts.find(p => p.id === parseInt(id || '0'));
        setPost(foundPost);
        
        if (foundPost) {
          const related = getRecentPosts(4).filter(p => p.id !== foundPost.id).slice(0, 3);
          setRelatedPosts(related);
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading post data:', error);
        setIsLoading(false);
      }
    };
    
    loadData();
    window.scrollTo(0, 0);
  }, [id]);
  
  // Loading state
  if (isLoading) {
    return (
      <Layout>
        <div className="container">
          <article className="section">
            <ContentPlaceholder lines={1} type="title" />
            <div className="post-meta" style={{ margin: '10px 0 20px' }}>
              <ContentPlaceholder lines={1} type="text" />
            </div>
            
            <div className="image-container" style={{ height: '400px', marginBottom: '20px' }}>
              <div className="image-buffer">
                <div className="loading-spinner"></div>
              </div>
            </div>
            
            <ContentPlaceholder lines={10} type="text" />
          </article>
        </div>
      </Layout>
    );
  }
  
  // Redirect to 404 if post not found
  if (!post) {
    return (
      <Layout>
        <div className="container section text-center">
          <h2>Post not found</h2>
          <p>The post you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => navigate('/')} className="mt-2">
            Return to Home
          </button>
        </div>
      </Layout>
    );
  }
  
  // Format the date
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return (
    <Layout>
      <div className="container">
        <article className="section">
          <div className="mb-2">
            <CategoryList categories={post.categories} />
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span>{formattedDate}</span> • <span>By {post.author}</span>
            </div>
          </div>
          
          <div className="post-header-image mb-2">
            <ImageWithLoader 
              src={post.imageUrl} 
              alt={post.title} 
              style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', borderRadius: '8px' }}
            />
          </div>
          
          <div 
            className="post-content mb-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          
          <div className="post-footer">
            <TagList tags={post.tags} />
          </div>
        </article>
        
        {relatedPosts.length > 0 && (
          <div className="section">
            <h2 className="mb-2">Related Posts</h2>
            <div className="grid grid-3">
              {relatedPosts.map(relatedPost => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default SinglePostPage; 