import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import HeroSection from '../components/HeroSection';
import CategoriesSection from '../components/CategoriesSection';
import BestSellersSection from '../components/BestSellersSection';
import SaleEventSection from '../components/SaleEventSection';
import NewsletterSection from '../components/NewsletterSection';

function HomePage() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');

  const homeProducts = [
    // Featured Products
    {
      id: 'home-1',
      name: "Premium Wireless Headphones",
      price: "$199.99",
      originalPrice: "$299.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
      category: "Featured Electronics",
      featured: true
    },
    {
      id: 'home-2',
      name: "Designer Leather Bag",
      price: "$89.99",
      originalPrice: "$129.99",
      discount: "31% OFF",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop",
      category: "Featured Fashion",
      featured: true
    },
    {
      id: 'home-3',
      name: "Smart Fitness Watch",
      price: "$149.99",
      originalPrice: "$199.99",
      discount: "25% OFF",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
      category: "Featured Electronics",
      featured: true
    },
    {
      id: 'home-4',
      name: "Elegant Summer Dress",
      price: "$79.99",
      originalPrice: "$119.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop",
      category: "Featured Fashion",
      featured: true
    },
    // New Arrivals
    {
      id: 'home-5',
      name: "Wireless Earbuds Pro",
      price: "$129.99",
      originalPrice: "$179.99",
      discount: "28% OFF",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop",
      category: "New Arrivals",
      new: true
    },
    {
      id: 'home-6',
      name: "Casual Denim Jacket",
      price: "$69.99",
      originalPrice: "$99.99",
      discount: "30% OFF",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop",
      category: "New Arrivals",
      new: true
    },
    {
      id: 'home-7',
      name: "Portable Bluetooth Speaker",
      price: "$59.99",
      originalPrice: "$89.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop",
      category: "New Arrivals",
      new: true
    },
    {
      id: 'home-8',
      name: "Stylish Crossbody Bag",
      price: "$45.99",
      originalPrice: "$65.99",
      discount: "30% OFF",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop",
      category: "New Arrivals",
      new: true
    },
    // Trending Items
    {
      id: 'home-9',
      name: "Smart Home Hub",
      price: "$199.99",
      originalPrice: "$249.99",
      discount: "20% OFF",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
      category: "Trending",
      trending: true
    },
    {
      id: 'home-10',
      name: "Athletic Performance Shoes",
      price: "$89.99",
      originalPrice: "$129.99",
      discount: "31% OFF",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
      category: "Trending",
      trending: true
    },
    {
      id: 'home-11',
      name: "Minimalist Watch",
      price: "$79.99",
      originalPrice: "$119.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop",
      category: "Trending",
      trending: true
    },
    {
      id: 'home-12',
      name: "Organic Cotton Hoodie",
      price: "$49.99",
      originalPrice: "$69.99",
      discount: "29% OFF",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop",
      category: "Trending",
      trending: true
    }
  ];

  const categories = ['All', 'Featured', 'New Arrivals', 'Trending'];

  const filteredProducts = homeProducts.filter(product => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Featured') return product.featured;
    if (activeCategory === 'New Arrivals') return product.new;
    if (activeCategory === 'Trending') return product.trending;
    return true;
  });

  return (
    <main>
      <HeroSection />
      <CategoriesSection />
      
      {/* Enhanced Product Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Discover Amazing Products</h2>
            <p className="text-xl text-gray-600">Shop our curated collection of premium items</p>
            
            {/* Category Filter Tabs */}
            <div className="flex justify-center space-x-1 bg-gray-100 rounded-lg p-1 mt-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                    activeCategory === category
                      ? 'bg-amber-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount}
                    </span>
                  </div>
                  {product.new && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                        NEW
                      </span>
                    </div>
                  )}
                  {product.trending && (
                    <div className="absolute top-2 right-2">
                      <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                        TRENDING
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-1">{product.category}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                  </div>
                  <button 
                    onClick={() => addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      category: product.category
                    })}
                    className="w-full bg-amber-600 text-white py-2 px-4 rounded-md hover:bg-amber-700 transition-all duration-200 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Products Button */}
          <div className="text-center mt-12">
            <button className="bg-amber-600 text-white px-8 py-3 rounded-lg hover:bg-amber-700 transition-all duration-200 transform hover:scale-105 font-medium">
              View All Products
            </button>
          </div>
        </div>
      </section>

      <BestSellersSection />
      <SaleEventSection />
      <NewsletterSection />
    </main>
  );
}

export default HomePage;
