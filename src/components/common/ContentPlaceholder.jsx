import React from 'react';

const ContentPlaceholder = ({ lines = 3, type = 'text' }) => {
  const renderLines = () => {
    const lineTypes = ['long', 'medium', 'short', 'medium', 'long'];
    return Array(lines).fill(0).map((_, index) => (
      <div 
        key={index} 
        className={`content-placeholder ${type} ${lineTypes[index % lineTypes.length]}`}
      ></div>
    ));
  };

  return <div className="content-placeholder-container">{renderLines()}</div>;
};

export default ContentPlaceholder; 