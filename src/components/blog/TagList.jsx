import React from 'react';
import { Link } from 'react-router-dom';

const TagList = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <Link
          key={index}
          to={`/tag/${encodeURIComponent(tag)}`}
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
        >
          #{tag}
        </Link>
      ))}
    </div>
  );
};

export default TagList;