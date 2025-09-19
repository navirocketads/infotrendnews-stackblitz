import React, { useState } from 'react';
import { ShoppingCart, Star, Zap, Coffee, Heart, Shield, Award, Truck, Check, ArrowLeft } from 'lucide-react';

interface PersonalizedProductProps {
  setCurrentPage: (page: string) => void;
}

const PersonalizedProduct: React.FC<PersonalizedProductProps> = ({ setCurrentPage }) => {
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: 3,
    name: "CaffeBoost Natural",
    description: "Natural caffeine from green beans with L-theanine for focus without anxiety",
    price: 24.90,
    originalPrice: 34.90,
    image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4.7,
    reviews: 156,
    benefits: ["Slow-release caffeine", "No jitters or anxiety", "Improves mood", "Sustained energy for 6-8 hours"],
    ingredients: ["Organic green coffee", "L-theanine", "Taurine", "B-complex vitamins"],
    testimonials: [
      {
        name: "Mark R.",
        age: 54,
        location: "Texas",
        text: "This natural caffeine blend changed my mornings completely. No more crashes!"
      },
      {
        name: "John S.",
        age: 61,
        location: "California", 
        text: "Finally found something that gives me energy without making me anxious."
      }
    ]
  };

  const handleAddToCart = () => {
    // Fire TikTok conversion
    if (window.ttq) {
      window.ttq.track('AddToCart', {
        value: product.price * quantity,
        currency: 'USD',
        content_type: 'product',
        content_id: product.id.toString(),
        content_name: product.name,
        quantity: quantity
      });
    }
    
    setCurrentPage('checkout');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-orange-200 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center text-orange-600 hover:text-orange-700 font-medium mr-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Products
          </button>
          <div className="flex items-center">
            <Coffee className="h-6 w-6 text-orange-600 mr-2" />
            <span className="text-lg font-bold text-orange-800">Personalized Recommendation</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        
        {/* Personalization Banner */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-8 mb-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-white bg-opacity-20 rounded-full p-3">
              <Check className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            🎯 Perfect Match Found!
          </h1>
          <p className="text-xl mb-6">
            Based on your quiz answers, this is the ideal product for your specific needs
          </p>
          <div className="bg-white bg-opacity-20 rounded-lg p-4 inline-block">
            <p className="font-semibold">
              ✅ Personalized just for you • ✅ 94% success rate • ✅ Natural ingredients
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Product Image */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  -{Math.round((1 - product.price / product.originalPrice!) * 100)}% OFF
                </div>
                <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  🎯 RECOMMENDED FOR YOU
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                <Shield className="h-6 w-6 text-green-600 mb-2 mx-auto" />
                <div className="text-sm font-semibold text-gray-900">100% Natural</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                <Truck className="h-6 w-6 text-blue-600 mb-2 mx-auto" />
                <div className="text-sm font-semibold text-gray-900">Fast Delivery</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                <Award className="h-6 w-6 text-purple-600 mb-2 mx-auto" />
                <div className="text-sm font-semibold text-gray-900">30-Day Guarantee</div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h2>
            <p className="text-lg text-gray-600 mb-6">{product.description}</p>

            {/* Rating */}
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                  />
                ))}
              </div>
              <span className="ml-3 text-gray-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center mb-2">
                <span className="text-sm text-gray-500 line-through mr-3">
                  ${product.originalPrice?.toFixed(2)}
                </span>
                <span className="text-4xl font-bold text-green-600">
                  ${product.price.toFixed(2)}
                </span>
              </div>
              <p className="text-green-600 font-semibold">
                💰 You save ${(product.originalPrice! - product.price).toFixed(2)} with this personalized recommendation!
              </p>
            </div>

            {/* Benefits */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Key Benefits:</h3>
              <div className="space-y-3">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Natural Ingredients:</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <div key={index} className="bg-amber-50 px-3 py-2 rounded-lg text-sm font-medium text-amber-800">
                    {ingredient}
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity:
              </label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                >
                  -
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold py-4 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center mb-4"
            >
              <ShoppingCart className="h-6 w-6 mr-3" />
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>

            <div className="text-center text-sm text-gray-600">
              <div className="flex items-center justify-center mb-2">
                <Shield className="h-4 w-4 text-green-500 mr-1" />
                <span>Secure checkout • 30-day money-back guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            What Others Are Saying
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-orange-600 font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}, {testimonial.age}
                    </div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
                <div className="flex items-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedProduct;