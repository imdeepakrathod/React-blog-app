import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import BlogGrid from '../components/blog/BlogGrid';
import { getPostsByTag, getAllTags } from '../data/blogData';

const TagPage = () => {
  const { tag } = useParams();
  const navigate = useNavigate();
  const decodedTag = tag ? decodeURIComponent(tag) : '';
  
  const posts = getPostsByTag(decodedTag);
  const allTags = getAllTags();
  
  // Check if the tag exists
  const tagExists = allTags.includes(decodedTag);
  
  // Scroll to top on mount and tag change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tag]);
  
  // If tag doesn't exist, show a message
  if (!tagExists) {
    return (
      <Layout>
        <div className="container section text-center">
          <h2>Tag not found</h2>
          <p>The tag you're looking for doesn't exist.</p>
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
          <h1>Tag: #{decodedTag}</h1>
          <p>{posts.length} {posts.length === 1 ? 'post' : 'posts'} with this tag</p>
        </div>
        
        <div className="mb-2">
          <h3>Popular Tags</h3>
          <div className="tag-list mt-1">
            {allTags.map((t, index) => (
              <a 
                key={index}
                href={`/tag/${encodeURIComponent(t)}`}
                className={`tag ${t === decodedTag ? 'active' : ''}`}
                style={t === decodedTag ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
              >
                #{t}
              </a>
            ))}
          </div>
        </div>
        
        {posts.length > 0 ? (
          <BlogGrid posts={posts} />
        ) : (
          <div className="text-center p-2">
            <h3>No posts with this tag</h3>
            <p>There are currently no posts with the #{decodedTag} tag.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default TagPage; 