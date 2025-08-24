import React from 'react';

function FeaturesPage() {
  const features = [
    {
      id: 1,
      title: "Free Shipping",
      description: "Free shipping on all orders over $50",
      icon: "🚚",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      title: "Secure Payment",
      description: "100% secure payment with SSL encryption",
      icon: "🔒",
      color: "bg-green-100 text-green-600"
    },
    {
      id: 3,
      title: "24/7 Support",
      description: "Round the clock customer support",
      icon: "💬",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 4,
      title: "Easy Returns",
      description: "30-day hassle-free return policy",
      icon: "↩️",
      color: "bg-orange-100 text-orange-600"
    },
    {
      id: 5,
      title: "Quality Guarantee",
      description: "Premium quality products guaranteed",
      icon: "⭐",
      color: "bg-yellow-100 text-yellow-600"
    },
    {
      id: 6,
      title: "Fast Delivery",
      description: "Same day shipping on select items",
      icon: "⚡",
      color: "bg-red-100 text-red-600"
    }
  ];

  const technologies = [
    {
      name: "React.js",
      description: "Modern frontend framework for dynamic user interfaces",
      icon: "⚛️"
    },
    {
      name: "Tailwind CSS",
      description: "Utility-first CSS framework for rapid UI development",
      icon: "🎨"
    },
    {
      name: "Vite",
      description: "Fast build tool and development server",
      icon: "⚡"
    },
    {
      name: "Responsive Design",
      description: "Mobile-first approach for all devices",
      icon: "📱"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Features</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes our ecommerce platform special. We combine cutting-edge technology 
            with exceptional customer service to deliver the best shopping experience.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4">{tech.icon}</span>
                  <h3 className="text-xl font-semibold text-gray-900">{tech.name}</h3>
                </div>
                <p className="text-gray-600">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-8">Performance Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-amber-100">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">&lt;2s</div>
              <div className="text-amber-100">Load Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-amber-100">Support</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50k+</div>
              <div className="text-amber-100">Happy Customers</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Experience Our Features?</h3>
          <p className="text-gray-600 mb-6">Start shopping today and discover the difference quality makes.</p>
          <div className="space-x-4">
            <button className="bg-amber-600 text-white px-8 py-3 rounded-lg hover:bg-amber-700 transition-all duration-200 transform hover:scale-105 font-medium">
              Start Shopping
            </button>
            <button className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default FeaturesPage;
