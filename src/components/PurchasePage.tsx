import React, { useEffect } from 'react';
import { Check, Package, Truck, Mail } from 'lucide-react';

interface PurchasePageProps {
  setCurrentPage: (page: string) => void;
}

const PurchasePage: React.FC<PurchasePageProps> = ({ setCurrentPage }) => {
  useEffect(() => {
    console.log('🚀 PURCHASE PAGE LOADED!');
    console.log('🎯 Attempting to fire TikTok pixel...');
    
    // Dispara o evento do TikTok Pixel quando a página carrega
    if (window.ttq) {
      console.log('✅ TikTok pixel found! Tracking CompletePayment event...');
      window.ttq.track('CompletePayment', {
        value: 49.00,
        currency: 'USD',
        content_type: 'product',
        content_id: 'infotrendnews-health-products',
        content_name: 'InfoTrendNews Health Products'
      });
      console.log('🎉 TikTok CompletePayment event fired successfully!');
    } else {
      console.log('❌ TikTok pixel (window.ttq) not found!');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-blue-600" />
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🎉 Order Confirmed!
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Thank you for your purchase! Your order has been processed successfully and you will receive a confirmation email shortly.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <Package className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Order Processed</h3>
                <p className="text-sm text-gray-600">Your order is being prepared</p>
              </div>
              <div className="text-center">
                <Truck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Fast Shipping</h3>
                <p className="text-sm text-gray-600">Delivery in 2-3 business days</p>
              </div>
              <div className="text-center">
                <Mail className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900">Email Sent</h3>
                <p className="text-sm text-gray-600">Check your inbox</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-8">
            <p className="text-blue-800 font-semibold mb-2">
              📧 Order Number: #ITN{Date.now().toString().slice(-6)}
            </p>
            <p className="text-gray-700 text-sm">
              Save this number to track your order
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setCurrentPage('home')}
              className="w-full bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
            
            <p className="text-sm text-gray-500">
              Questions? Contact us: <strong>contact@infotrendnews.online</strong>
            </p>
          </div>

          {/* Trust Badges */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex justify-center items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <Check className="h-4 w-4 text-blue-600 mr-1" />
                Secure Purchase
              </div>
              <div className="flex items-center">
                <Check className="h-4 w-4 text-blue-600 mr-1" />
                30 Days Guarantee
              </div>
              <div className="flex items-center">
                <Check className="h-4 w-4 text-blue-600 mr-1" />
                24/7 Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchasePage;