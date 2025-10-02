import React from 'react';
import { SlideData } from '../types/slide';
import * as Icons from 'lucide-react';

interface SlideProps {
  slide: SlideData;
  isActive: boolean;
}

export const Slide: React.FC<SlideProps> = ({ slide, isActive }) => {
  const IconComponent = Icons[slide.icon as keyof typeof Icons] as React.FC<{className?: string}>;

  return (
    <div
      className={`absolute inset-0 transition-all duration-500 ease-in-out ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'
      }`}
    >
      <div className={`h-full ${slide.bgColor} p-8 md:p-12 flex flex-col`}>
        <div className="max-w-5xl mx-auto w-full h-full flex flex-col">
          {/* Header Section */}
          <div className="flex items-center justify-center mb-12 pt-8">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center border-2 border-blue-100">
                <IconComponent className="w-10 h-10 text-blue-600" style={{ color: '#0070C0' }} />
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-500 mb-2">
                  スライド {slide.id} / 5
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800" style={{ color: '#004080' }}>
                  {slide.content.heading}
                </h1>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100">
              {/* Profile Photo for Slide 1 */}
              {slide.id === 1 && (
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <img 
                      src="/YL7A5913セレクトｓＲＭ 2.jpg" 
                      alt="プロフィール写真"
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-lg border-4 border-white"
                    />
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-2" style={{ borderColor: '#004080' }}>
                      <IconComponent className="w-6 h-6" style={{ color: '#004080' }} />
                    </div>
                  </div>
                </div>
              )}

              {slide.content.body && (
                <p className="text-xl md:text-2xl leading-relaxed text-gray-700 mb-8 font-medium">
                  {slide.content.body}
                </p>
              )}

              {slide.content.bulletPoints && (
                <div className="space-y-1">
                  {slide.id === 1 && (
                    <h3 className="text-2xl font-bold mb-6" style={{ color: '#004080' }}>
                      ■ 得意分野
                    </h3>
                  )}
                  <ul className="space-y-4">
                    {slide.content.bulletPoints.map((point, index) => (
                      <li 
                        key={index}
                        className="flex items-start space-x-4 group"
                      >
                        <div 
                          className="w-3 h-3 rounded-full mt-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-200"
                          style={{ backgroundColor: index % 2 === 0 ? '#0070C0' : '#3CB371' }}
                        />
                        <span className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};