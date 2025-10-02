import React from 'react';

interface ProgressBarProps {
  currentSlide: number;
  totalSlides: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentSlide, totalSlides }) => {
  const progress = (currentSlide / totalSlides) * 100;

  return (
    <div className="w-full h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#D9D9D9' }}>
      <div 
        className="h-full transition-all duration-500 ease-out"
        style={{ 
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #004080 0%, #0070C0 100%)'
        }}
      />
    </div>
  );
};