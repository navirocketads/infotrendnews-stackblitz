import React from 'react';

const UpsellPage: React.FC = () => {
  const [timeLeft, setTimeLeft] = React.useState(10 * 60); // 10 minutes in seconds

  React.useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    // Load external script
    const script = document.createElement('script');
    script.src = 'https://assets.mycartpanda.com/cartx-ecomm-ui-assets/js/libs/ocu-external.js';
    script.async = true;
    script.onload = () => {
      // Initialize OcuExternal after script loads
      if (window.OcuExternal) {
        new window.OcuExternal();
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src*="ocu-external.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Headline */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              WAIT! Special Upgrade Offer
            </h1>
            <p className="text-xl md:text-2xl text-red-400 font-bold">
              UPGRADE TO A FOUR MONTH SUPPLY FOR BETTER RESULTS, WITH A SPECIAL PRICE
            </p>
            
            {/* Countdown Timer */}
            <div className="mt-8 mb-8">
              <p className="text-white text-lg mb-4">⏰ This offer expires in:</p>
              <div className="bg-red-600 text-white text-4xl md:text-6xl font-bold py-4 px-8 rounded-lg inline-block shadow-lg">
                {formatTime(timeLeft)}
              </div>
              <p className="text-red-400 text-sm mt-2">Don't miss this limited-time opportunity!</p>
            </div>
          </div>

          {/* Product Offer Image */}
          <div className="mb-8">
            <img
              src="http://info.rambomax.com/wp-content/uploads/2025/08/UPSELL-2BOTTLES.jpg"
              alt="Special Upgrade Offer - 6 Bottles"
              className="w-full max-w-3xl mx-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Buttons Section */}
          <div className="space-y-4 mb-12">
            {/* Accept Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! UPGRADE MY ORDER
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=no"
                className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
              >
                No, refuse it
              </a>
            </div>
          </div>

          {/* 3 Reasons Copy */}
          <div className="mt-12 mb-8 text-left max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
              3 REASONS TO GET A FOUR MONTH SUPPLY
            </h2>
            
            <div className="space-y-6 text-white">
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  1
                </div>
                <p className="text-lg leading-relaxed">
                  Due to the difficulty in producing our supplement, mainly due to the difficulty in importing the ingredients, we don't always have it in stock. The last time we ran out, it took about 1 year to produce a new batch.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  2
                </div>
                <p className="text-lg leading-relaxed">
                  As I mentioned, the complete treatment for reversing erectile dysfunction and premature ejaculation is completed within 4 months. This is the only way to ensure you'll never experience this embarrassment again. With the 2-month treatment, you'll see results, but you'll still see this problem haunting you after you stop taking it.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  3
                </div>
                <p className="text-lg leading-relaxed">
                  Continuous use, even after four months, has proven extremely beneficial in men over 45 further enhancing already excellent results. It's like a daily dose of masculinity that every man needs after 45.
                </p>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-red-900 border-2 border-red-600 rounded-lg">
              <p className="text-white text-lg font-bold text-center leading-relaxed">
                BUT DON'T DELAY, THERE ARE OTHER PEOPLE VIEWING THIS PAGE AT THE SAME TIME AS YOU, AND THEY CAN TAKE OVER YOU AND GET THE BOTTLES
              </p>
            </div>
          </div>

          {/* Buttons Section - Repeated after copy */}
          <div className="space-y-4 mb-12">
            {/* Accept Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! UPGRADE MY ORDER
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=no"
                className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
              >
                No, refuse it
              </a>
            </div>
          </div>

          {/* Image Sequence */}
          <div className="mb-12 -mx-4">
            <div className="space-y-0">
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.19.43.jpg"
                  alt="Product testimonial 1"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.20.20.jpg"
                  alt="Product testimonial 2"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.20.29.jpg"
                  alt="Product testimonial 3"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.20.37.jpg"
                  alt="Product testimonial 4"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.24.58.jpg"
                  alt="Product testimonial 5"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.25.08.jpg"
                  alt="Product testimonial 6"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.25.14.jpg"
                  alt="Product testimonial 7"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
              <div className="w-full px-0">
                <img
                  src="http://info.rambomax.com/wp-content/uploads/2025/07/Screenshot-2025-07-11-at-03.25.21.jpg"
                  alt="Product testimonial 8"
                  className="w-full max-w-4xl mx-auto"
                />
              </div>
            </div>
          </div>

          {/* Urgency Warning */}
          <div className="mt-12 mb-8 text-center max-w-3xl mx-auto">
            <div className="bg-red-900 border-2 border-red-600 rounded-lg p-6">
              <p className="text-white text-lg font-bold mb-4 leading-relaxed">
                REMEMBER: This is a ONE-TIME OFFER. You won't see it again. The next batch won't be produced until next year.
              </p>
              <p className="text-white text-base mb-6 leading-relaxed">
                And importantly, our product is only sold here on this website. We don't sell through Amazon or Walmart, so avoid imitations.
              </p>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                UPGRADE NOW
              </a>
              <div className="mt-4">
                <a 
                  href="https://pay.gvitalabs.com/ex-ocu/next-offer/go2e9nz2XP?accepted=no"
                  className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
                >
                  No, refuse it
                </a>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-center text-gray-300 text-sm max-w-2xl mx-auto">
            <p className="mb-4">
              🔒 Your payment information is secure and will be processed automatically.
            </p>
            <p>
              ⚡ This is a one-time special offer available only on this page.
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 mt-20 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <p className="text-gray-500 text-xs max-w-6xl mx-auto leading-relaxed">
              The information we provide is not intended to replace consultation with a qualified medical professional. We encourage you to inform your doctor about any changes you make to your lifestyle and discuss them with him or her. For questions or concerns about any medical conditions you may have, please contact your doctor. The content of the website and the product for sale are based on the author's opinion and are provided "AS IS" and "AS AVAILABLE". You should conduct your own research and verify the information with other sources when researching health issues and always review the information carefully with your healthcare professional before using any of the protocols presented on this website and/or the product sold here. Testimonials, case studies, and examples found on this page are results submitted to us by FloraSlim users and may not reflect the typical buyer's experience, may not apply to an average person, and are not intended to represent or guarantee that any person will achieve the same or similar results. Some names and personally identifying information on this site have been changed to protect individuals' privacy. The statements on this website have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. The information provided by this website or this company is not a substitute for a face-to-face consultation with your physician and should not be construed as individual medical advice. The testimonials on this website are individual cases and do not guarantee that you will get the same results. All content, including text, graphics, images, and information, contained on or available through this website is for general information purposes only. You are encouraged to confirm any information obtained from or through this website with other sources and review all information regarding any medical condition or treatment with your physician. NEVER DISREGARD PROFESSIONAL MEDICAL ADVICE OR DELAY SEEKING MEDICAL TREATMENT BECAUSE OF SOMETHING YOU HAVE READ ON OR ACCESSED THROUGH THIS WEBSITE.
            </p>
            
            <p className="text-gray-500 text-xs">
              © 2024 All rights reserved. This content is for informational purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UpsellPage;