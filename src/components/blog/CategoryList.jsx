import React from 'react';
import { Link } from 'react-router-dom';

const CategoryList = ({ categories }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-3">
      {categories.map((category, index) => (
        <Link
          key={index}
          to={`/category/${encodeURIComponent(category)}`}
          className="px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors"
        >
          {category}
        </Link>
      ))}
    </div>
  );
};

export default CategoryList;