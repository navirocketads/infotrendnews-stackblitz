import React from 'react';
import { useEffect } from 'react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz12Props {
  setCurrentPage: (page: string) => void;
}

const Quiz12: React.FC<Quiz12Props> = ({ setCurrentPage }) => {
  useEffect(() => {
    // Dispara PageView quando entra no Quiz
    if (window.gtag) {
      window.gtag('event', 'conversion', { 
        'send_to': 'AW-17498226158/GvSVCPqyposbEO775pdB' // Page view conversion
      });
    }
  }, []);

  const handleWatchPresentation = () => {
    // Dispara GO TO VSL quando vai para VSL
    if (window.gtag) {
      window.gtag('event', 'conversion', { 
        'send_to': 'AW-17498226158/BIFBCLe6posbEO775pdB' // GO TO VSL conversion
      });
    }

    const vslUrl = buildVSLUrl('https://vsl.infotrendnews.online/senatorfinalgads');
    window.location.href = vslUrl;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header like screenshot */}
      <div className="bg-gray-100 border-b border-gray-200 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-green-500 text-2xl mr-3">✱</span>
            <span className="text-gray-800 font-semibold text-lg">SELF-CARE TIPS</span>
          </div>
          <div className="flex items-center">
            <span className="text-2xl mr-2">🇺🇸</span>
            <span className="text-gray-800 font-semibold text-lg">Trending in the US</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Article Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
            Ditch the Blue Pills for Good — Men Over 50 Are Using This Honey Tonic Instead
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-6 leading-tight">
            The Honey Tonic That Gets You Harder, Thicker, and Back in Control
          </h2>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src="https://article.updateflux.online/assets/adv2-img2.png" 
            alt="Red honey mixture being prepared" 
            className="w-full rounded-lg"
          />
        </div>

        {/* Subheadline */}
        <div className="mb-8 text-center">
          <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-semibold">
            A strange natural red honey ritual is helping men 45+ regain rock-solid confidence at home — no pills, no awkward talks, no planning.
          </p>
        </div>

        {/* CTA Button 1 */}
        <div className="text-center my-8">
          <button 
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
          >
            👉 Watch the short presentation
          </button>
          <p className="text-sm text-gray-600 mt-2">Free access — limited availability today</p>
        </div>

        {/* Article Content */}
        <div className="prose prose-xl max-w-none">
          
          {/* Bullets Section */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 text-center leading-tight">
              What You'll Discover in This Breakthrough Presentation:
            </h2>
            
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 mb-8">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>The everyday "healthy" breakfast habit</strong> that can kill stamina in 24 hours (and the simple swap that neutralizes it).
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>Why testosterone isn't the real culprit behind ED</strong> — and the hidden "parasite effect" that quietly strangles blood flow.
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>The exact way to combine a unique red honey</strong> with two common kitchen ingredients to support circulation fast.
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>The timing window that boosts results</strong> (do it outside this window and you can lose 60% of the effect).
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>Adjustments that men make</strong> if they smoke, are overweight, or manage blood sugar — so the ritual still delivers.
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>The confidence switch:</strong> how men stop clock-watching and get spontaneity back — naturally.
                  </span>
                </div>
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <span className="text-lg text-gray-800">
                    <strong>A simple way to track progress in days</strong> without pressure, anxiety, or awkward "planned" moments.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Final CTA */}
          <div className="text-center my-12 p-8 bg-red-50 rounded-lg border-2 border-red-200">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-lg text-xl transition-colors duration-200 shadow-lg"
            >
              👉 See the red honey ritual now
            </button>
            <p className="text-sm text-gray-600 mt-2">Access is limited — watch while it's still available for free</p>
          </div>

          <div className="text-center text-sm text-gray-500 mt-8 p-4 bg-gray-100 rounded-lg">
            <p>
              <strong>Editorial Note:</strong> This article is for informational purposes only. It highlights a natural approach men over 45 are using to restore confidence, circulation, and vitality. Always consult your doctor if you have a medical condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz12;