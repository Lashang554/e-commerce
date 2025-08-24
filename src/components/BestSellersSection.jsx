import React, { useState } from 'react';
import ProductCard from './ProductCard';

const BestSellersSection = () => {
  const [activeCategory, setActiveCategory] = useState('Mens');

  const categories = ['Mens', 'Womens', 'Kids'];

  const products = [
    // Men's Products
    {
      id: 1,
      name: 'Nike Air Max 97 OG',
      price: 229.00,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Mens'
    },
    {
      id: 2,
      name: 'Hampton Linen Shirt',
      price: 99.00,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    {
      id: 3,
      name: 'Coastal Linen S/S Shirt',
      price: 349.00,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    {
      id: 4,
      name: 'Stonewashed Utility Jacket',
      price: 529.00,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    {
      id: 5,
      name: 'Tampa Boardy',
      price: 79.00,
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7b80a?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    {
      id: 6,
      name: 'Mens Stardan Sneaker',
      price: 69.00,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Mens'
    },
    {
      id: 7,
      name: 'Prince Tennis Shorts',
      price: 179.00,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    {
      id: 8,
      name: 'Lean Dean',
      price: 259.00,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Mens'
    },
    // Women's Products
    {
      id: 9,
      name: 'Elegant Summer Dress',
      price: 89.00,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Womens'
    },
    {
      id: 10,
      name: 'Stylish Handbag',
      price: 129.00,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Womens'
    },
    {
      id: 11,
      name: 'Fashionable Sunglasses',
      price: 79.00,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Womens'
    },
    {
      id: 12,
      name: 'Comfortable Sneakers',
      price: 109.00,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Womens'
    },
    {
      id: 13,
      name: 'Casual Blouse',
      price: 69.00,
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Womens'
    },
    {
      id: 14,
      name: 'Designer Jeans',
      price: 149.00,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Womens'
    },
    {
      id: 15,
      name: 'Evening Gown',
      price: 299.00,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Womens'
    },
    {
      id: 16,
      name: 'Leather Jacket',
      price: 199.00,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Womens'
    },
    // Kids' Products
    {
      id: 17,
      name: 'Kids Adventure Backpack',
      price: 39.00,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Kids'
    },
    {
      id: 18,
      name: 'Children Rain Jacket',
      price: 49.00,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Kids'
    },
    {
      id: 19,
      name: 'Educational Building Blocks',
      price: 29.00,
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Kids'
    },
    {
      id: 20,
      name: 'Kids Sports Shoes',
      price: 59.00,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Kids'
    },
    {
      id: 21,
      name: 'Fun T-Shirt',
      price: 24.00,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Kids'
    },
    {
      id: 22,
      name: 'Kids Winter Hat',
      price: 19.00,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Kids'
    },
    {
      id: 23,
      name: 'Children Sunglasses',
      price: 34.00,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      quickAdd: false,
      category: 'Kids'
    },
    {
      id: 24,
      name: 'Kids Water Bottle',
      price: 14.00,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      quickAdd: true,
      category: 'Kids'
    }
  ];

  const filteredProducts = products.filter(product => product.category === activeCategory);

  return (
    <section className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Best Sellers</h2>
          
          {/* Category Filter Tabs */}
          <div className="flex justify-center space-x-1 bg-white rounded-lg p-1 shadow-sm border border-amber-100">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                  activeCategory === category
                    ? 'bg-amber-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-amber-100'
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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Explore More Button */}
        <div className="text-center mt-12">
          <button className="bg-amber-600 text-white px-8 py-3 rounded-lg hover:bg-amber-700 transition-all duration-200 transform hover:scale-105 font-medium">
            Explore More
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;
