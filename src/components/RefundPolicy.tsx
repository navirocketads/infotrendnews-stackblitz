import React from 'react';

const RefundPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Refund Policy</h1>
          
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> January 2025
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 30-Day Money-Back Guarantee</h2>
            <p className="text-gray-700 mb-6">
              We offer an unconditional 30-day money-back guarantee for all our products. If you are not 
             completely satisfied with your InfoTrendNews products, you can request a full refund within 30 days 
              of your purchase date.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How to Request a Refund</h2>
            <p className="text-gray-700 mb-4">
              To request a refund, you must:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Contact us within 30 days of purchase</li>
              <li>Provide your order number or purchase email</li>
              <li>Briefly explain the reason for your request (optional)</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Refund Processing</h2>
            <p className="text-gray-700 mb-6">
              Once your refund request is approved, we will process your request and a credit will automatically 
              be applied to your credit card or original method of payment, within 5-10 business days.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Late or Missing Refunds</h2>
            <p className="text-gray-700 mb-6">
              If you haven't received a refund yet, first check your bank account again. Then contact your 
              credit card company, it may take some time before your refund is officially posted. If you've 
              done all of this and you still have not received your refund yet, please contact us.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Sale Items</h2>
            <p className="text-gray-700 mb-6">
              Only regular priced items may be refunded. Unfortunately, sale items cannot be refunded, 
              only exchanged for store credit.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Contact Us</h2>
            <p className="text-gray-700 mb-4">
              To request a refund or ask questions:
            </p>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-700">
               <strong>Email:</strong> refunds@infotrendnews.online<br/>
               <strong>Phone:</strong> 1-800-INFOTRENDNEWS<br/>
                <strong>Hours:</strong> Monday-Friday, 9 AM - 6 PM EST<br/>
                <strong>Response time:</strong> Within 24 hours
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6">
              <h3 className="text-lg font-semibold text-green-800 mb-2">💚 Our Promise</h3>
              <p className="text-green-700">
                We believe so strongly in the quality of our products that we offer this hassle-free guarantee. 
                Your satisfaction is our #1 priority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;