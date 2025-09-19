import React from 'react';

const Upsell2Page: React.FC = () => {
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
              UPGRADE TO A 6 MONTH SUPPLY, WITH A 500$ OFF AS A GIFT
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
              src="http://info.rambomax.com/wp-content/uploads/2025/08/UPSELL-3BOTTLES.jpg"
              alt="Special Upgrade Offer - 3 Bottles"
              className="w-full max-w-3xl mx-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Buttons Section */}
          <div className="space-y-4 mb-12">
            {/* Accept Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! GET 3 MORE BOTTLES
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=no"
                className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
              >
                No, refuse it
              </a>
            </div>
          </div>

          {/* 6 Reasons Copy */}
          <div className="mt-12 mb-8 text-left max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
              THE REASONS 9 OUT OF 10 MEN ARE UPGRADING TO A 6-MONTH TREATMENT AND WHY IT WOULD BE SMART FOR YOU TO DO THE SAME
            </h2>
            
            <div className="space-y-6 text-white">
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  1
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">6 Months Is the Proven Minimum for Full Results</h3>
                  <p>
                    As I mentioned earlier, <strong className="text-yellow-300">the complete treatment for reversing erectile dysfunction and premature ejaculation requires at least 6 months</strong>. With just 3 months, you'll see results — <strong className="text-green-400">firmer erections, more stamina</strong> — but if you stop there, <strong className="text-red-400">the problem can return</strong>. Only by completing the 6-month cycle can you ensure <strong className="text-yellow-300">these embarrassing issues stay in the past, once and for all</strong>.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  2
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">Lock in Stronger, Lasting Erections</h3>
                  <p>
                    Think about it: <strong className="text-green-400">the first 3 months wake up your system</strong>… but it's <strong className="text-yellow-300">the next 3 months that cement the transformation</strong>. This is when <strong className="text-green-400">erections become stronger, morning wood returns consistently</strong>, and you feel confident knowing <strong className="text-yellow-300">your performance won't let you down when it matters most</strong>.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  3
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">Restore Natural Confidence in Every Area of Life</h3>
                  <p>
                    When <strong className="text-green-400">your sex life is thriving, it shows everywhere else</strong> — at work, with your partner, even in how you carry yourself. Completing the 6-month treatment isn't just about fixing ED. It's about <strong className="text-yellow-300">erasing self-doubt and stepping into every room with the quiet confidence of a man who knows he's in control</strong>.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  4
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">Prevent the Embarrassing Relapse That Happens When You Stop Too Soon</h3>
                  <p>
                    Many men make the mistake of quitting early — they get results, feel better, and then <strong className="text-red-400">the problem creeps back</strong>. Why? Because they never gave their body enough time to fully repair the damage. <strong className="text-yellow-300">6 months is the minimum window your vessels and hormones need to reset and rebuild</strong>. Don't stop halfway and risk undoing all your progress.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  5
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">Your Best Investment in Masculinity and Freedom</h3>
                  <p>
                    Six months from now, you can either look back knowing you invested in yourself — and now enjoy <strong className="text-green-400">strong, spontaneous erections and full stamina</strong> — or regret that you stopped too soon. <strong className="text-yellow-300">For less than the cost of a daily coffee, you can lock in the complete treatment today and never have to face the shame of ED again</strong>.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  6
                </div>
                <div className="text-lg leading-relaxed">
                  <h3 className="text-yellow-400 font-bold text-xl mb-2">Political Changes That Could Leave You Waiting a Whole Year</h3>
                  <p>
                    This isn't like buying a shirt you can reorder anytime. Our formula depends on <strong className="text-yellow-300">rare imported ingredients that are incredibly hard to source</strong>. The last time we ran out, men had to wait <strong className="text-red-400">almost an entire year</strong> before a new batch was produced. Imagine finally regaining your confidence in bed… only to have it ripped away because we're out of stock. <strong className="text-yellow-300">Don't risk losing your results — secure them now.</strong>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-red-900 border-2 border-red-600 rounded-lg">
              <p className="text-white text-lg font-bold text-center leading-relaxed">
                BUT DON'T DELAY, THERE ARE OTHER PEOPLE VIEWING THIS PAGE AT THE SAME TIME AS YOU, AND THEY CAN TAKE OVER YOU AND GET THE BOTTLES
              </p>
            </div>
          </div>

          {/* Buttons Section - Repeated after reasons */}
          <div className="space-y-4 mb-12">
            {/* Accept Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! GET 3 MORE BOTTLES
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=no"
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
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                GET 3 MORE BOTTLES
              </a>
              <div className="mt-4">
                <a 
                  href="https://pay.gvitalabs.com/ex-ocu/next-offer/4lYr3yxjpP?accepted=no"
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

export default Upsell2Page;