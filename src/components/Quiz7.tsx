import React, { useState, useEffect } from 'react';
import { Play, Clock, Users, CheckCircle, Eye, Zap } from 'lucide-react';
import { buildVSLUrl, getDefaultVSLUrl } from '../utils/trafficParams';

interface Quiz7Props {
  setCurrentPage: (page: string) => void;
}

const Quiz7: React.FC<Quiz7Props> = ({ setCurrentPage }) => {
  const [showTransition, setShowTransition] = useState(false);

  useEffect(() => {
    const checkProxy = async () => {
      try {
        const response = await fetch("https://proxycheck.io/v2/?key=public-o61e7r-151cm8-22151x&vpn=1&asn=1&risk=1");
        const data = await response.json();
        const ip = data.ip || Object.keys(data).find(k => k !== "status");

        if (!ip) {
          localStorage.setItem("isBlockedUser", "0");
          return;
        }

        const isProxy = data[ip]?.proxy === "yes" || parseInt(data[ip]?.risk || "0") >= 1;
        localStorage.setItem("isBlockedUser", isProxy ? "1" : "0");
      } catch (err) {
        localStorage.setItem("isBlockedUser", "0");
      }
    };

    checkProxy();
  }, []);

  const handleWatchPresentation = () => {
    window.location.href = 'http://vsl.infotrendnews.online/senatorfinalgads';
  };

  const handleAnswerAndTransition = () => {
    // Mostra tela de loading
    setShowTransition(true);
    
    // Após 2 segundos, vai para VSL
    setTimeout(() => {
      handleWatchPresentation();
    }, 2000);
  };

  // Tela de transição/loading
  if (showTransition) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md mx-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Preparing your personalized recommendations…
          </h2>
          <div className="flex items-center justify-center text-gray-600">
            <Clock className="h-5 w-5 mr-2" />
            <span>Analyzing your answers to find the perfect solution for you...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-8 px-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-4">
              One Quick Question Before We Continue...
            </h1>
            <p className="text-lg opacity-90">
              Your answer helps us personalize your experience
            </p>
          </div>

          <div className="p-8 md:p-12">
            
            {/* Main Question */}
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Would you try a 30-second morning blend — made with ingredients in your kitchen — if it could support blood flow and intimacy?
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                (94% of men in our survey said they would.)
              </p>

              {/* First CTA Button */}
              <button
                onClick={handleAnswerAndTransition}
                className="bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-8 flex items-center mx-auto"
              >
                <Play className="h-6 w-6 mr-3" />
                YES - Show Me This Natural Method
              </button>

              {/* Urgency Message */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center mb-3">
                  <Clock className="h-6 w-6 text-red-600 mr-2" />
                  <span className="text-red-800 font-bold text-lg">Limited Access</span>
                </div>
                <p className="text-red-700 font-semibold">
                  Limited spots available for today's private video — claim yours now. Only 17 spots left
                </p>
              </div>
            </div>

            {/* What You'll See Section */}
            <div className="mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                In this private presentation, you'll see:
              </h3>
              
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-8 mb-8">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                    <span className="text-lg text-gray-800">
                      <strong>Why poor circulation is silently sabotaging performance</strong> — and how to spot the early signs.
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                    <span className="text-lg text-gray-800">
                      <strong>The 3 kitchen ingredients</strong> that can help support healthy blood flow naturally.
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                    <span className="text-lg text-gray-800">
                      <strong>A little-known "morning trigger"</strong> used in private clubs to boost vitality.
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                    <span className="text-lg text-gray-800">
                      <strong>Why most over-the-counter solutions fail</strong> to address the real cause.
                    </span>
                  </div>
                  <div className="flex items-start">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                    <span className="text-lg text-gray-800">
                      <strong>How to mix this at home in under 30 seconds</strong> — and the one thing you must NOT add.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA */}
            <div className="text-center">
              <button
                onClick={handleAnswerAndTransition}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-6 flex items-center mx-auto"
              >
                <Eye className="h-6 w-6 mr-3" />
                YES - Show Me This Natural Method
              </button>
              
              <p className="text-gray-600 italic">
                ⚠️ This presentation may be removed without notice
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-3 gap-6 text-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <CheckCircle className="h-8 w-8 text-green-600 mb-3 mx-auto" />
            <h3 className="font-bold text-gray-900 mb-2">100% Natural</h3>
            <p className="text-sm text-gray-600">Kitchen ingredients only</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <Zap className="h-8 w-8 text-yellow-600 mb-3 mx-auto" />
            <h3 className="font-bold text-gray-900 mb-2">30 Seconds</h3>
            <p className="text-sm text-gray-600">Quick morning ritual</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <Users className="h-8 w-8 text-blue-600 mb-3 mx-auto" />
            <h3 className="font-bold text-gray-900 mb-2">94% Success</h3>
            <p className="text-sm text-gray-600">Survey results</p>
          </div>
        </div>
      </div>
    </div>
  )
  const vslUrl = buildVSLUrl(getDefaultVSLUrl());
  window.open(vslUrl, '_blank');
};

export default Quiz7;