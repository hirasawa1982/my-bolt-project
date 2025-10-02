import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext
}) => {
  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={onPrevious}
        disabled={currentSlide === 1}
        className="flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ 
          borderColor: '#004080',
          color: '#004080'
        }}
        onMouseEnter={(e) => {
          if (currentSlide !== 1) {
            e.currentTarget.style.backgroundColor = '#004080';
            e.currentTarget.style.color = 'white';
          }
        }}
        onMouseLeave={(e) => {
          if (currentSlide !== 1) {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#004080';
          }
        }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={onNext}
        disabled={currentSlide === totalSlides}
        className="flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ 
          borderColor: '#004080',
          color: '#004080'
        }}
        onMouseEnter={(e) => {
          if (currentSlide !== totalSlides) {
            e.currentTarget.style.backgroundColor = '#004080';
            e.currentTarget.style.color = 'white';
          }
        }}
        onMouseLeave={(e) => {
          if (currentSlide !== totalSlides) {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#004080';
          }
        }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};