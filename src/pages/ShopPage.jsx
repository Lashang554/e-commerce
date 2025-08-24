import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

function ShopPage() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');
  
  const featuredProducts = [
    // Men's Products
    {
      id: 1,
      name: "Premium Wireless Headphones",
      price: "$199.99",
      originalPrice: "$299.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop",
      category: "Men's Electronics"
    },
    {
      id: 2,
      name: "Designer Leather Bag",
      price: "$89.99",
      originalPrice: "$129.99",
      discount: "31% OFF",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop",
      category: "Men's Fashion"
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      price: "$149.99",
      originalPrice: "$199.99",
      discount: "25% OFF",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop",
      category: "Men's Electronics"
    },
    {
      id: 4,
      name: "Organic Cotton T-Shirt",
      price: "$24.99",
      originalPrice: "$39.99",
      discount: "38% OFF",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop",
      category: "Men's Fashion"
    },
    // Women's Products
    {
      id: 5,
      name: "Elegant Summer Dress",
      price: "$79.99",
      originalPrice: "$119.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop",
      category: "Women's Fashion"
    },
    {
      id: 6,
      name: "Stylish Handbag",
      price: "$65.99",
      originalPrice: "$89.99",
      discount: "27% OFF",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop",
      category: "Women's Fashion"
    },
    {
      id: 7,
      name: "Fashionable Sunglasses",
      price: "$45.99",
      originalPrice: "$69.99",
      discount: "34% OFF",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop",
      category: "Women's Accessories"
    },
    {
      id: 8,
      name: "Comfortable Sneakers",
      price: "$89.99",
      originalPrice: "$129.99",
      discount: "31% OFF",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
      category: "Women's Footwear"
    },
    // Kids' Products
    {
      id: 9,
      name: "Kids' Adventure Backpack",
      price: "$34.99",
      originalPrice: "$49.99",
      discount: "30% OFF",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop",
      category: "Kids' Accessories"
    },
    {
      id: 10,
      name: "Children's Rain Jacket",
      price: "$29.99",
      originalPrice: "$44.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
      category: "Kids' Clothing"
    },
    {
      id: 11,
      name: "Educational Building Blocks",
      price: "$19.99",
      originalPrice: "$29.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=300&h=300&fit=crop",
      category: "Kids' Toys"
    },
    {
      id: 12,
      name: "Kids' Sports Shoes",
      price: "$39.99",
      originalPrice: "$59.99",
      discount: "33% OFF",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
      category: "Kids' Footwear"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop</h1>
          <p className="text-xl text-gray-600">Discover our complete collection of premium products</p>
          <div className="mt-6">
            <span className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mr-2">
              Limited Time Offers
            </span>
            <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
              Free Shipping
            </span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Shop by Category</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {['All', 'Men\'s Fashion', 'Men\'s Electronics', 'Women\'s Fashion', 'Women\'s Accessories', 'Women\'s Footwear', 'Kids\' Clothing', 'Kids\' Accessories', 'Kids\' Toys', 'Kids\' Footwear'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                  activeCategory === category
                    ? 'bg-amber-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            {activeCategory === 'All' ? 'All Products' : activeCategory}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts
              .filter(product => activeCategory === 'All' || product.category === activeCategory)
              .map((product) => (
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
                </div>
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-1">{product.category}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-lg font-bold text-gray-900">{product.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-amber-600 text-white py-2 px-4 rounded-md hover:bg-amber-700 transition-all duration-200 transform hover:scale-105"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Offers Banner */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-2">Special Member Benefits</h3>
          <p className="text-blue-100 mb-4">Join our loyalty program and get exclusive access to member-only deals</p>
          <button className="bg-white text-blue-600 px-6 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
            Join Now
          </button>
        </div>
      </div>
    </main>
  );
}

export default ShopPage;
