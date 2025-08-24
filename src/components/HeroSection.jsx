import React from 'react';

const HeroSection = () => {
  return (
    <section className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-left space-y-6">
            <div className="mb-6">
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                HOLIDAY 2022
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Men's New Arrivals
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              New colors, now also available in men's sizing
            </p>
            <button className="bg-gray-900 text-white px-8 py-4 rounded-none hover:bg-gray-800 transition-colors duration-200 font-medium text-lg">
              View Collection
            </button>
            
            {/* Pagination Indicators */}
            <div className="flex space-x-2 mt-8">
              <div className="w-3 h-3 bg-gray-900 rounded-full"></div>
              <div className="w-3 h-3 border-2 border-gray-900 rounded-full"></div>
            </div>
          </div>

         
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
