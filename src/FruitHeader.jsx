import React, { useState, useEffect } from 'react';
import './FruitHeader.css';

const images = [
  { id: 1, src: '/imag1.jpg', alt: 'Apple' },
  { id: 2, src: '/imag2.jpg', alt: 'Banana' },
  { id: 3, src: '/imag3.jpg', alt: 'Mango' },
  { id: 4, src: '/imag4.jpg', alt: 'Orange' },
  { id: 5, src: '/imag5.jpg', alt: 'Grapes' },
  { id: 6, src: '/imag6.jpg', alt: 'Watermelon' },
  { id: 7, src: '/imag7.jpg', alt: 'Pineapple' }
];

const FruitHeader = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        
        <p>Get the best quality fruits at your doorstep</p>
      </div>
      <div className="header-slider">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.alt}
            className={`header-image ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </header>
  );
};

export default FruitHeader;