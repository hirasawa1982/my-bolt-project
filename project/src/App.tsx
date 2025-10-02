import React, { useState, useEffect } from 'react';
import { Slide } from './components/Slide';
import { Navigation } from './components/Navigation';
import { SlideIndicator } from './components/SlideIndicator';
import { ProgressBar } from './components/ProgressBar';
import { slides } from './data/slideData';
import { FileSpreadsheet, Code2 } from 'lucide-react';

function App() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const nextSlide = () => {
    if (currentSlide < slides.length) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const previousSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        previousSlide();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: '#004080' }}
            >
              <FileSpreadsheet className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold" style={{ color: '#004080' }}>
                Excel自動化・VBA専門
              </h1>
              <p className="text-sm" style={{ color: '#555555' }}>
                地方中小企業向け副業案件応募プロフィール
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <SlideIndicator currentSlide={currentSlide} totalSlides={slides.length} />
            <Navigation 
              currentSlide={currentSlide}
              totalSlides={slides.length}
              onPrevious={previousSlide}
              onNext={nextSlide}
            />
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <ProgressBar currentSlide={currentSlide} totalSlides={slides.length} />

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">
        {slides.map((slide) => (
          <Slide 
            key={slide.id}
            slide={slide}
            isActive={currentSlide === slide.id}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm" style={{ color: '#555555' }}>
            <Code2 className="w-4 h-4" />
            <span>20年のソフトウェア開発・検証業務経験</span>
          </div>
          <div className="text-sm" style={{ color: '#555555' }}>
            キーボードの← →キーでナビゲーション可能
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;