import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { blogPosts } from '../data/blogData';

const TagsPage = () => {
  // Extract all unique tags from blog posts
  const allTags = new Set();
  blogPosts.forEach(post => {
    post.tags.forEach(tag => allTags.add(tag));
  });
  
  // Convert Set to Array and sort alphabetically
  const tags = Array.from(allTags).sort();
  
  // Count posts for each tag
  const tagCounts = tags.reduce((acc, tag) => {
    const count = blogPosts.filter(post => post.tags.includes(tag)).length;
    return { ...acc, [tag]: count };
  }, {});

  return (
    <Layout>
      <div className="container">
        <h1>All Tags</h1>
        <p>Browse our content by tag</p>
        
        <div className="tags-container" style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '1rem', 
          margin: '2rem 0' 
        }}>
          {tags.map(tag => (
            <Link 
              key={tag} 
              to={`/tag/${tag}`} 
              className="tag" 
              style={{ 
                fontSize: `${Math.max(1, Math.min(2, 1 + (tagCounts[tag] / 10)))}rem`,
                padding: '0.5rem 1rem'
              }}
            >
              {tag} ({tagCounts[tag]})
            </Link>
          ))}
        </div>
        
        <h2>Popular Tags</h2>
        <div className="grid grid-3">
          {tags
            .sort((a, b) => tagCounts[b] - tagCounts[a])
            .slice(0, 6)
            .map(tag => (
              <div key={tag} className="card">
                <div className="card-content">
                  <h3>{tag}</h3>
                  <p>{tagCounts[tag]} {tagCounts[tag] === 1 ? 'post' : 'posts'}</p>
                  <div className="card-footer">
                    <Link to={`/tag/${tag}`} className="button">
                      View Posts
                    </Link>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </Layout>
  );
};

export default TagsPage; 