import React from 'react';

const Downsell3Page: React.FC = () => {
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
              TOO MUCH FOR YOU?
            </h1>
            <p className="text-xl md:text-2xl text-red-400 font-bold">
              KEEP 6 BOTTLES WITH AN ADVANCED FORMULA! GET FASTER RESULTS AND IMPROVE EVERY ASPECT OF YOUR HEALTH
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
              src="http://info.rambomax.com/wp-content/uploads/2025/08/DOWNSELL-FORMULA-UPGRADE-2.jpg"
              alt="Special Downsell Offer - 2 Bottles"
              className="w-full max-w-3xl mx-auto rounded-lg shadow-lg"
            />
          </div>

          {/* Pricing */}
          <div className="mb-8 text-center">
            <h3 className="text-xl font-bold text-white mb-4">Premium Formula Upgrade</h3>
            <div className="text-gray-500 text-lg line-through mb-2">
              $69.90 per bottle → Total: $419.40
            </div>
            <div className="text-2xl font-bold text-yellow-600">
              $19.90 per bottle → Total: $119.40
            </div>
          </div>

          {/* Buttons Section */}
          <div className="space-y-4 mb-12">
            {/* Accept Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/q7YEqLaYMp?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! UPGRADE TO A POWERFUL FORMULA
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/q7YEqLaYMp?accepted=no"
                className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
              >
                No, refuse it
              </a>
            </div>
          </div>

          {/* 4 Reasons Copy */}
          <div className="mt-12 mb-8 text-left max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
             WHY 9 OUT OF 10 BUYERS GOT A FORMULA UPGRADE AND YOU SHOULD DO THE SAME
            </h2>
            
            <div className="space-y-6 text-white">
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  1
                </div>
                <p className="text-lg leading-relaxed">
                 <strong>3x More Effective.</strong> 9 out of 10 men noticed faster and stronger results using the advanced formula.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  2
                </div>
                <p className="text-lg leading-relaxed">
                 Beyond accelerating results for erectile dysfunction, this advanced formula is designed to improve every aspect of health for men over 45. Benefits include muscle strength, hair health, anti-aging, body pain relief, fatigue reduction, memory enhancement... it's a complete solution for men over 45 to avoid aging problems.
                </p>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                  3
                </div>
                <p className="text-lg leading-relaxed">
                 Due to the rarity and difficulty of importing the ingredients, the most advanced formula is not sold on our main page. You can only upgrade on this page.
               </p>
             </div>
             
             <div className="flex items-start space-x-4">
               <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-lg flex-shrink-0 mt-1">
                 4
               </div>
               <p className="text-lg leading-relaxed">
                 <strong>Insane results for Only $19.90 per bottle (Total: $119.40)</strong>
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
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/q7YEqLaYMp?accepted=yes"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 rounded-lg text-xl transition-colors shadow-lg hover:shadow-xl transform hover:scale-105 transition-transform"
              >
                YES! UPGRADE TO A POWERFUL FORMULA
              </a>
            </div>

            {/* Decline Button */}
            <div>
              <a 
                href="https://pay.gvitalabs.com/ex-ocu/next-offer/q7YEqLaYMp?accepted=no"
                className="inline-block text-red-400 hover:text-red-300 text-base underline transition-colors font-medium"
              >
                No, refuse it
              </a>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
};

export default Downsell3Page;