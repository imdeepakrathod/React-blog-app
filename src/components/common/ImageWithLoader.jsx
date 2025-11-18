import React, { useState } from 'react';

const ImageWithLoader = ({ src, alt, className, style }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  
  const fallbackImage = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop';
  
  const handleLoad = () => {
    setIsLoaded(true);
  };
  
  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };
  
  return (
    <div 
      className={`image-container ${isLoaded ? 'image-loaded' : ''}`} 
      style={{
        ...style,
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#f0f0f0',
        aspectRatio: '16/9',
        ...(!style?.height && { height: '200px' })
      }}
    >
      {!isLoaded && (
        <div className="image-buffer">
          <div className="loading-spinner"></div>
        </div>
      )}
      <img
        src={hasError ? fallbackImage : src}
        alt={alt}
        className={className}
        onLoad={handleLoad}
        onError={handleError}
        style={{ 
          opacity: isLoaded ? 1 : 0, 
          transition: 'opacity 0.3s ease',
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }}
      />
    </div>
  );
};

export default ImageWithLoader; 