import React from 'react';

function BlogPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Blog</h1>
          <p className="text-xl text-gray-600">Discover the latest trends, tips, and insights</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Blog Post 1 */}
          <article className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop" 
              alt="Fashion Trends" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="text-sm text-blue-600 mb-2">Fashion & Style</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Top Fashion Trends for 2024</h3>
              <p className="text-gray-600 mb-4">Discover the hottest fashion trends that will dominate the style scene this year...</p>
              <button className="text-blue-600 hover:text-blue-800 font-medium">Read More →</button>
            </div>
          </article>

          {/* Blog Post 2 */}
          <article className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop" 
              alt="Shopping Tips" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="text-sm text-green-600 mb-2">Shopping Guide</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Shopping Tips for Online Shopping</h3>
              <p className="text-gray-600 mb-4">Learn how to make the most of your online shopping experience with these expert tips...</p>
              <button className="text-green-600 hover:text-green-800 font-medium">Read More →</button>
            </div>
          </article>

          {/* Blog Post 3 */}
          <article className="bg-white rounded-lg shadow-md overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=250&fit=crop" 
              alt="Lifestyle" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="text-sm text-purple-600 mb-2">Lifestyle</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sustainable Living: Eco-Friendly Shopping</h3>
              <p className="text-gray-600 mb-4">Explore how to make environmentally conscious choices while shopping for your favorite items...</p>
              <button className="text-purple-600 hover:text-purple-800 font-medium">Read More →</button>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}

export default BlogPage;