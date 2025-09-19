import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Bug, Zap, Heart, Shield, Lock, Users } from 'lucide-react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz5Props {
  setCurrentPage: (page: string) => void;
}

const Quiz5: React.FC<Quiz5Props> = ({ setCurrentPage }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string[] }>({});
  const [showResult, setShowResult] = useState(false);
  const [socialProofIndex, setSocialProofIndex] = useState(0);
  const [showTransition, setShowTransition] = useState(false);

  // Social proof messages
  const socialProofMessages = [
    "Mark R. (54) from Texas just unlocked his video",
    "2,314 men started this quiz today",
    "John S. (61) just finished and is now watching",
    "Men from 47 states have completed this quiz this week",
    "Over 12,000 men have already seen this solution"
  ];

  // Rotate social proof every 4-5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setSocialProofIndex((prev) => (prev + 1) % socialProofMessages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);


   // Fire conversion when user reaches a specific question
  useEffect(() => {
    // Google Ads - Quiz6 pageview conversion
    if (typeof gtag !== 'undefined') {
      gtag('event', 'conversion', {
        'send_to': 'AW-17498226158/GvSVCPqyposbEO775pdB'
      });
    }
  }, [currentQuestion]);

  const questions = [
    {
      id: 1,
      question: "Are you over 40 years old?",
      type: "single",
      options: [
        "Yes",
        "No"
      ]
    },
    {
      id: 2,
      question: "Which of these frustrates you the most right now?",
      type: "single",
      options: [
        "Not getting fully hard",
        "Losing it too quickly",
        "Feeling zero drive",
        "All of the above"
      ]
    },
    {
      id: 3,
      question: "Have you tried anything to fix your ED before?",
      type: "single",
      options: [
        "Yes, but it barely worked",
        "Yes, but hated the side effects",
        "No, I didn't trust the options",
        "No, I didn't know there were natural solutions"
      ]
    },
    {
      id: 4,
      question: "Would you be open to an at-home recipe — using common kitchen ingredients — that men over 40 are using to reverse ED?",
      type: "single",
      options: [
        "Yes, absolutely",
        "I'd be curious",
        "Not sure yet"
      ]
    },
    {
      id: 5,
      question: "If you could get back strong, reliable erections — naturally — what would it mean for you?",
      type: "single",
      options: [
        "I'd feel like myself again",
        "I'd enjoy intimacy without fear",
        "I'd rebuild my confidence",
        "All of the above"
      ]
    }
  ];

   const handleAnswer = (questionId: number, option: string) => {
    setAnswers({ ...answers, [questionId]: [option] });

    // Se é a última pergunta, dispara o evento GoToVSL AGORA
    if (currentQuestion === questions.length - 1) {
      // Google Ads - GoToVSL conversion (user finished quiz and will be redirected)
      if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
          'send_to': 'AW-17498226158/BIFBCLe6posbEO775pdB'
        });
      }
    }

    // Auto advance for all questions
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        // Show transition screen before going to VSL
        setShowTransition(true);
        setTimeout(() => {
          handleWatchPresentation();
        }, 1800);
      }
    }, 500);
  };

  const handleWatchPresentation = () => {
    // Constrói a URL da VSL com todos os parâmetros de tráfego
    const vslUrlWithParams = buildVSLUrl('https://vsl.infotrendnews.online/senatorfinalgads');
    
    // Redireciona para a VSL com todos os parâmetros
    window.location.href = vslUrlWithParams;
  };

  const currentQ = questions[currentQuestion];

  // Transition screen
  if (showTransition) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md mx-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Preparing your personalized recommendations…
          </h2>
          <div className="flex items-center justify-center text-gray-600">
            <Lock className="h-5 w-5 mr-2" />
            <span>Analyzing your answers to find the perfect products for you...</span>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            
            {/* Result Header */}
            <div className="bg-gradient-to-r from-red-600 to-orange-700 text-white text-center py-8 px-6">
              <div className="flex justify-center mb-4">
                <Bug className="h-12 w-12 animate-pulse" />
              </div>
              <h1 className="text-2xl md:text-4xl font-bold mb-4">
                🚨 Your Body Is Sending You Warning Signs
              </h1>
              <p className="text-lg md:text-xl opacity-90">
                Based on your answers, you're experiencing the early stages of a condition that's silently destroying millions of men's vitality...
              </p>
            </div>

            <div className="p-8 md:p-12">
              
              {/* Immediate CTA */}
              <div className="text-center mb-12">
                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-red-800 mb-4">
                     WATCH THIS NOW: Discover the 30-Second Morning Ritual That's Reversing ED in Men Over 40
                  </h2>
                  <p className="text-lg text-red-700 mb-6">
                    A Harvard-trained doctor reveals the shocking truth about what's really causing your problems... and the simple kitchen ingredient that's fixing it for thousands of men.
                  </p>
                </div>
                
                <button
                  onClick={handleWatchPresentation}
                  className="bg-red-600 hover:bg-red-700 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 flex items-center mx-auto animate-pulse"
                >
                  <Play className="h-6 w-6 mr-3" />
                  🎥 WATCH: The 30-Second ED Fix now
                </button>
                
                <p className="text-gray-600 italic">
                  ⚠️ This presentation has been removed 3 times. Watch before it disappears again.
                </p>
              </div>

              {/* What You'll Discover */}
              <div className="mb-12">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
                   What You'll Discover in This Shocking Presentation:
                </h3>
                
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8 mb-8">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>The "Beetle Enzyme Secret"</strong> — Why a rare compound found in a specific beetle is the key to reversing ED naturally (and why Big Pharma is trying to suppress this information)</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>The 30-Second Morning Ritual</strong> — The exact kitchen ingredients and simple mixing method that's giving men rock-hard erections within 72 hours (even if you're 60+)</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>The "Blood Flow Multiplier"</strong> — How this ancient combination increases nitric oxide by 340% and floods your manhood with fresh, oxygenated blood</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Why Viagra Actually Makes ED Worse</strong> — The disturbing truth about how prescription pills are creating permanent damage to your cardiovascular system</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-green-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>The Vegas Club Owner's Secret</strong> — How elite male performers maintain their stamina and hardness for hours using this natural protocol</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* What Happens If You Don't Act */}
              <div className="mb-12">
                <h3 className="text-2xl md:text-3xl font-bold text-red-800 mb-6 text-center">
                  💀 What Happens If You Don't Fix This NOW
                </h3>
                
                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-8 mb-8">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Complete Sexual Shutdown</strong> — Your ED will progressively worsen until even the strongest pills stop working, leaving you completely unable to perform</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Relationship Destruction</strong> — Your partner will lose attraction and respect, leading to infidelity, resentment, and eventual divorce (studies show 67% of marriages end due to sexual dysfunction)</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Cardiovascular Collapse</strong> — The same blood flow problems causing your ED are silently damaging your heart, increasing your risk of heart attack by 85%</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Mental Health Spiral</strong> — Depression, anxiety, and shame will consume you as your masculine identity crumbles, leading to social isolation and career destruction</span>
                    </div>
                    <div className="flex items-start">
                      <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                      <span className="text-lg text-gray-800"><strong>Permanent Damage</strong> — Every day you wait, the microscopic "performance killers" in your bloodstream cause irreversible damage to your penile tissue and blood vessels</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Urgency Section */}
              <div className="bg-gray-900 text-white rounded-xl p-8 mb-12 text-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  ⏰ You Have Less Than 24 Hours to Act
                </h3>
                <p className="text-lg mb-6">
                  This presentation has been BANNED multiple times by pharmaceutical lobbies. 
                  It could disappear forever at any moment. Don't let regret haunt you for the rest of your life.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div className="bg-red-600 p-4 rounded-lg">
                    <div className="text-2xl font-bold">72 Hours</div>
                    <div className="text-sm">To see first results</div>
                  </div>
                  <div className="bg-orange-600 p-4 rounded-lg">
                    <div className="text-2xl font-bold">$0</div>
                    <div className="text-sm">Cost to watch</div>
                  </div>
                  <div className="bg-yellow-600 p-4 rounded-lg">
                    <div className="text-2xl font-bold">100%</div>
                    <div className="text-sm">Natural ingredients</div>
                  </div>
                </div>
              </div>

              {/* Final CTA */}
              <div className="text-center">
                <button
                  onClick={handleWatchPresentation}
                  className="bg-red-600 hover:bg-red-700 text-white text-xl md:text-2xl font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-4 flex items-center mx-auto animate-bounce"
                >
                  <Play className="h-6 w-6 mr-3" />
                  🎥 WATCH: The 30-Second ED Fix now
                </button>
                
                <p className="text-red-600 font-bold">
                  ⚠️ Don't let another night of disappointment destroy your relationship
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Shield className="h-8 w-8 text-green-600 mb-3 mx-auto" />
              <h3 className="font-bold text-gray-900 mb-2">100% Natural</h3>
              <p className="text-sm text-gray-600">No synthetic compounds</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Zap className="h-8 w-8 text-yellow-600 mb-3 mx-auto" />
              <h3 className="font-bold text-gray-900 mb-2">Fast Results</h3>
              <p className="text-sm text-gray-600">Works in days, not weeks</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Heart className="h-8 w-8 text-red-600 mb-3 mx-auto" />
              <h3 className="font-bold text-gray-900 mb-2">Proven Method</h3>
              <p className="text-sm text-gray-600">Thousands of men using it</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-8 px-6">
            <div className="flex justify-center mb-4">
              <Bug className="h-10 w-10" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold mb-4">
              Could This Natural Tonic Restore What You Thought Was Lost?
            </h1>
            <p className="text-sm md:text-base opacity-90">
              Answer these 5 quick questions to see if your body is ready to benefit from this at-home blend men across the U.S. are quietly adopting…
            </p>
          </div>

          <div className="p-8">
            
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-blue-600">
                  {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Micro-Social Proof (rotativo) */}
            <div className="mb-6 text-center">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 inline-flex items-center">
                <Users className="h-4 w-4 text-green-600 mr-2" />
                <span className="text-sm text-green-700 font-medium">
                  {socialProofMessages[socialProofIndex]}
                </span>
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                {currentQ.question}
              </h2>

              <div className="space-y-3">
                {currentQ.options.map((option, index) => {
                  const isSelected = answers[currentQ.id]?.includes(option);
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(currentQ.id, option)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50 text-blue-800'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{option}</span>
                        {isSelected && (
                          <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stick CTA fantasma (desde Q2) */}
            {currentQuestion >= 1 && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center text-gray-600">
                  <Lock className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">Your tailored video unlocks after Q5</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz5;