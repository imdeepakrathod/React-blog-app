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
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <article className="max-w-4xl mx-auto">
            <ContentPlaceholder lines={1} type="title" />
            <div className="my-5">
              <ContentPlaceholder lines={1} type="text" />
            </div>

            <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse mb-5" />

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
        <div className="container mx-auto px-4 max-w-7xl py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Post not found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">The post you're looking for doesn't exist or has been removed.</p>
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
  
  // Format the date
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  return (
    <Layout>
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <article className="max-w-4xl mx-auto mb-12">
          <div className="mb-6">
            <CategoryList categories={post.categories} />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-3 mb-3">{post.title}</h1>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span>{formattedDate}</span> • <span>By {post.author}</span>
            </div>
          </div>

          <div className="mb-6">
            <ImageWithLoader
              src={post.imageUrl}
              alt={post.title}
              className="w-full max-h-[500px] object-cover rounded-lg"
            />
          </div>

          <div
            className="post-content text-gray-700 dark:text-gray-300 leading-relaxed mb-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <TagList tags={post.tags} />
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section className="py-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Related Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
};

export default SinglePostPage;