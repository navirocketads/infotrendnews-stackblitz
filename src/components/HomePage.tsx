import React, { useState } from 'react';
import { ShoppingCart, Star, Zap, Brain, Coffee, Heart, Link, Award, Truck, Shield, TrendingUp } from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  benefits: string[];
  ingredients: string[];
  featured?: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products: Product[] = [
    {
      id: 1,
      name: "VitalEnergy Max",
      description: "Natural concentrated juice with guarana, açaí and ginseng for lasting energy",
      price: 29.90,
      originalPrice: 39.90,
      image: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 324,
      category: "energy",
      benefits: ["Natural energy for 6-8 hours", "No energy crash", "Rich in antioxidants"],
      ingredients: ["Organic guarana", "Açaí", "Brazilian ginseng", "Bee honey"],
      featured: true
    },
    {
      id: 2,
      name: "BrainBoost Focus",
      description: "Premium blend for memory and concentration with ginkgo biloba and bacopa",
      price: 34.90,
      originalPrice: 49.90,
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.9,
      reviews: 198,
      category: "memory",
      benefits: ["Improves focus and concentration", "Strengthens memory", "Reduces mental fatigue"],
      ingredients: ["Ginkgo biloba", "Bacopa monnieri", "Rhodiola rosea", "Vitamin B12"],
      featured: true
    },
    {
      id: 3,
      name: "CaffeBoost Natural",
      description: "Natural caffeine from green beans with L-theanine for focus without anxiety",
      price: 24.90,
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.7,
      reviews: 156,
      category: "caffeine",
      benefits: ["Slow-release caffeine", "No jitters or anxiety", "Improves mood"],
      ingredients: ["Organic green coffee", "L-theanine", "Taurine", "B-complex vitamins"]
    },
    {
      id: 4,
      name: "VitalDetox Green",
      description: "Green detox juice with spirulina, chlorella and organic vegetables",
      price: 22.90,
      originalPrice: 29.90,
      image: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.6,
      reviews: 89,
      category: "detox",
      benefits: ["Detoxifies the body", "Rich in chlorophyll", "Alkalizes pH"],
      ingredients: ["Spirulina", "Chlorella", "Organic kale", "Sicilian lemon"]
    },
    {
      id: 5,
      name: "ImmuneShield Pro",
      description: "Immune booster with propolis, echinacea and vitamin C",
      price: 27.90,
      image: "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.8,
      reviews: 267,
      category: "immunity",
      benefits: ["Strengthens immune system", "Antioxidant action", "Prevents colds and flu"],
      ingredients: ["Green propolis", "Echinacea", "Vitamin C", "Chelated zinc"]
    },
    {
      id: 6,
      name: "RelaxNight Calm",
      description: "Relaxing blend with chamomile, valerian and magnesium for better sleep",
      price: 26.90,
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 4.5,
      reviews: 134,
      category: "relaxation",
      benefits: ["Improves sleep quality", "Reduces anxiety", "Natural relaxation"],
      ingredients: ["Chamomile", "Valerian", "Magnesium", "Lemon balm"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', icon: Link },
    { id: 'energy', name: 'Energy', icon: Zap },
    { id: 'memory', name: 'Memory & Focus', icon: Brain },
    { id: 'caffeine', name: 'Natural Caffeine', icon: Coffee },
    { id: 'detox', name: 'Detox', icon: Heart },
    { id: 'immunity', name: 'Immunity', icon: Shield },
    { id: 'relaxation', name: 'Relaxation', icon: Award }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const addToCart = (productId: number) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((total, [productId, quantity]) => {
      const product = products.find(p => p.id === parseInt(productId));
      return total + (product ? product.price * quantity : 0);
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Latest Health
                <span className="block text-indigo-200">Trends</span>
              </h1>
              <p className="text-xl mb-8 text-sky-100">
                Stay updated with the latest health and wellness trends at InfoTrendNews. 
                Expert insights, natural solutions, and trending health information for modern lifestyle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
                >
                  View Trends
                </button>
                <button 
                  onClick={() => setCurrentPage('checkout')}
                  className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-400 transition-all duration-300 flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Cart ({getTotalItems()})
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="InfoTrendNews health trends"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-400 mr-2" />
                  <div>
                    <div className="font-bold text-gray-900">4.8/5</div>
                    <div className="text-sm text-gray-600">+1,200 reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Latest Trends</h3>
              <p className="text-gray-600">Stay updated with the newest health and wellness trends</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Receive at home within 2-3 business days worldwide</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Total Guarantee</h3>
              <p className="text-gray-600">30 days guarantee or your money back</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trending Health Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the most popular health and wellness products trending right now. 
              Each product is carefully selected based on current health trends and expert recommendations.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mr-2" />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {product.featured && (
                  <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-center py-2 text-sm font-bold">
                    🔥 TRENDING NOW
                  </div>
                )}
                
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.originalPrice && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>

                  {/* Benefits */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {product.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through mr-2">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-2xl font-bold text-purple-600">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={() => addToCart(product.id)}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 flex items-center justify-center"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Summary */}
      {getTotalItems() > 0 && (
        <div className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-xl shadow-lg">
          <div className="flex items-center space-x-4">
            <div>
              <div className="font-bold">{getTotalItems()} items</div>
              <div className="text-blue-200">${getTotalPrice().toFixed(2)}</div>
            </div>
            <button
              onClick={() => setCurrentPage('checkout')}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default HomePage;