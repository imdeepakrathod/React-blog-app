import React from 'react';
import { Link } from 'react-router-dom';

const CategoryList = ({ categories }) => {
  return (
    <div className="category-list">
      {categories.map((category, index) => (
        <Link key={index} to={`/category/${encodeURIComponent(category)}`} className="category">
          {category}
        </Link>
      ))}
    </div>
  );
};

export default CategoryList; 