import React from 'react';
import { Link } from 'react-router-dom';

const TagList = ({ tags }) => {
  return (
    <div className="tag-list">
      {tags.map((tag, index) => (
        <Link key={index} to={`/tag/${encodeURIComponent(tag)}`} className="tag">
          #{tag}
        </Link>
      ))}
    </div>
  );
};

export default TagList; 