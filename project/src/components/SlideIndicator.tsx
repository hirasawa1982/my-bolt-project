import React from 'react';

interface SlideIndicatorProps {
  currentSlide: number;
  totalSlides: number;
}

export const SlideIndicator: React.FC<SlideIndicatorProps> = ({ currentSlide, totalSlides }) => {
  return (
    <div className="flex items-center space-x-3">
      <div className="flex space-x-2">
        {Array.from({ length: totalSlides }, (_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i + 1 === currentSlide 
                ? 'w-8' 
                : 'w-2'
            }`}
            style={{ 
              backgroundColor: i + 1 === currentSlide ? '#004080' : '#D9D9D9'
            }}
          />
        ))}
      </div>
      <span className="text-sm font-medium ml-2" style={{ color: '#555555' }}>
        {currentSlide} / {totalSlides}
      </span>
    </div>
  );
};