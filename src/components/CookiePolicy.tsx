import React from 'react';

const CookiePolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Cookie Policy</h1>
          
          <div className="prose max-w-none">
            <p className="text-gray-600 mb-6">
              <strong>Last updated:</strong> January 2025
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. What Are Cookies</h2>
            <p className="text-gray-700 mb-6">
              Cookies are small text files that are placed on your computer by websites that you visit. 
              They are widely used in order to make websites work, or work more efficiently, as well as 
              to provide information to the owners of the site.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Cookies</h2>
            <p className="text-gray-700 mb-4">
              We use cookies to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Keep you signed in during your visit</li>
              <li>Remember your preferences and settings</li>
              <li>Improve the speed/security of the site</li>
              <li>Customize content for you</li>
              <li>Measure how many people use our website</li>
              <li>Help our marketing efforts</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Types of Cookies We Use</h2>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Essential Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies are necessary for the website to function and cannot be switched off. 
              They are usually only set in response to actions made by you which amount to a request for services.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">Performance Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies allow us to count visits and traffic sources so we can measure and improve 
              the performance of our site. All information these cookies collect is aggregated.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">Functionality Cookies</h3>
            <p className="text-gray-700 mb-4">
              These cookies enable the website to provide enhanced functionality and personalization. 
              They may be set by us or by third party providers whose services we have added to our pages.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">Marketing Cookies</h3>
            <p className="text-gray-700 mb-6">
              These cookies may be set through our site by our advertising partners. 
              They may be used by those companies to build a profile of your interests.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. How to Control Cookies</h2>
            <p className="text-gray-700 mb-4">
              You can control and/or delete cookies as you wish. You can:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6">
              <li>Delete all cookies that are already on your computer</li>
              <li>Set most browsers to prevent them from being placed</li>
              <li>Use your browser settings to manage cookies</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Third-Party Cookies</h2>
            <p className="text-gray-700 mb-6">
              Our website may contain links to third-party websites. We are not responsible for the privacy 
              practices or the content of these websites. We recommend that you read the cookie policies 
              of these websites when you visit them.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Contact Us</h2>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-700">
               <strong>Email:</strong> cookies@infotrendnews.online<br/>
             <strong>Phone:</strong> 1-800-INFOTRENDNEWS
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;