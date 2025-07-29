import React, { useState, useEffect } from 'react';
import { ExternalLink, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { sponsors } from '../data/mockData';

const Sponsors: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === sponsors.length - 1 ? 0 : prevIndex + 1
        );
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentIndex(currentIndex === sponsors.length - 1 ? 0 : currentIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? sponsors.length - 1 : currentIndex - 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Sponsors</h1>
          <p className="text-xl text-gray-300 mb-8">Supporting our journey to excellence</p>
          <div className="flex items-center justify-center text-[#f4a261]">
            <Heart className="h-6 w-6 mr-2" />
            <span className="text-lg font-medium">Thank you for your support!</span>
          </div>
        </div>

        {/* Featured Sponsor Carousel */}
        <div className="relative mb-16">
          <div 
            className="bg-[#1a2332] rounded-2xl p-8 border border-[#f4a261]/20 min-h-[400px] flex items-center justify-center"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="text-center max-w-md">
              <div className="mb-6">
                <img 
                  src={sponsors[currentIndex].logo} 
                  alt={sponsors[currentIndex].name}
                  className="w-32 h-32 mx-auto rounded-xl object-cover shadow-lg"
                />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {sponsors[currentIndex].name}
              </h3>
              <p className="text-gray-300 mb-6">
                Proud supporter of Falcons Cricket Club
              </p>
              <a 
                href={sponsors[currentIndex].website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-[#f4a261] text-[#0d1b2a] rounded-full font-semibold hover:bg-[#f4a261]/90 transition-colors"
              >
                Visit Website
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#0d1b2a]/80 hover:bg-[#0d1b2a] text-white p-3 rounded-full transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#0d1b2a]/80 hover:bg-[#0d1b2a] text-white p-3 rounded-full transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-6 space-x-2">
            {sponsors.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-[#f4a261]' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Sponsors Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">All Our Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#1a2332] rounded-xl p-6 border border-[#f4a261]/20 hover:border-[#f4a261]/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="text-center">
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name}
                    className="w-20 h-20 mx-auto rounded-lg object-cover mb-4 group-hover:shadow-lg transition-shadow"
                  />
                  <h3 className="text-white font-semibold group-hover:text-[#f4a261] transition-colors">
                    {sponsor.name}
                  </h3>
                  <div className="flex items-center justify-center mt-2 text-gray-400 group-hover:text-[#f4a261] transition-colors">
                    <ExternalLink className="h-4 w-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Partnership CTA */}
        <div className="bg-gradient-to-r from-[#f4a261] to-orange-600 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-[#0d1b2a] mb-4">Become Our Partner</h2>
          <p className="text-[#0d1b2a] text-lg mb-6">
            Join us in supporting local cricket and building a stronger community
          </p>
          <button className="bg-[#0d1b2a] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#0d1b2a]/90 transition-colors">
            Contact Us for Partnership
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sponsors;