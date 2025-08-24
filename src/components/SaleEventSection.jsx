import React from 'react';

const SaleEventSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-red-500 to-pink-500 text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Sale Event</h2>
          <h3 className="text-2xl md:text-3xl font-semibold mb-4">Summer Shirt Limited Offer – $20</h3>
          <p className="text-lg mb-8 opacity-90">
            Until 12/27/21. Use code FESTIVE at checkout
          </p>
          <button className="bg-white text-red-500 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 font-bold text-lg">
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default SaleEventSection;
