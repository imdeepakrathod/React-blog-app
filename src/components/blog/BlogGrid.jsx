import React from 'react';
import BlogCard from './BlogCard';

const BlogGrid = ({ posts }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center p-2">
        <h3>No posts found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-3" style={{ alignItems: 'stretch' }}>
      {posts.map((post) => (
        <div key={post.id} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <BlogCard post={post} />
        </div>
      ))}
    </div>
  );
};

export default BlogGrid; 