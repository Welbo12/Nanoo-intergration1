import React from 'react'
const Limag = ({ imageSrc, imagePosition = 'right', className = '' }) => {
  const isImageLeft = imagePosition === 'left';

  return (
    <div className={`imaga ${isImageLeft ? 'image-left' : 'image-right'} ${className}`}>
      <div 
      // className="" 
      // style={{ width: '100%', height: '100%' }}
      >
        <img 
          src={imageSrc} 
          alt="Illustration" 
          // style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </div>
    </div>
  );
};

export default Limag