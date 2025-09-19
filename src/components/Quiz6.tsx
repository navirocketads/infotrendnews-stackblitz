import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Bug, Zap, Heart, Shield, Lock, Users } from 'lucide-react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz6Props {
  setCurrentPage: (page: string) => void;
}

const Quiz6: React.FC<Quiz6Props> = ({ setCurrentPage }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string[] }>({});
  const [showResult, setShowResult] = useState(false);
  const [socialProofIndex, setSocialProofIndex] = useState(0);
  const [showTransition, setShowTransition] = useState(false);

  // Social proof messages rotativo (abaixo da barra de progresso)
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


  useEffect(() => {
    // Dispara PageView quando entra no Quiz
    if (window.gtag) {
      window.gtag('event', 'conversion', { 
        'send_to': 'AW-17498226158/GvSVCPqyposbEO775pdB' // Page view conversion
      });
    }
  }, []);

  
  const questions = [
    {
      id: 1,
      question: "Have you ever worried about ED — even if it was just once?",
      type: "single",
      options: [
        "Yes",
        "No"
      ],
      microSocialProof: "John M., 57 – 'I thought it was just age, but this ritual surprised me.'"
    },
    {
      id: 2,
      question: "When it comes to your performance, what frustrates you the most?",
      type: "single",
      options: [
        "Losing firmness too soon",
        "Taking too long to get started",
        "Inconsistent performance",
        "All of the above"
      ],
      microSocialProof: "Charles F., 61 – 'I was ready to give up, but this mixture changed everything.'"
    },
    {
      id: 3,
      question: "Have you ever tried anything to improve blood flow or energy?",
      type: "single",
      options: [
        "Yes, pills or prescriptions",
        "Yes, other natural methods",
        "No, I've never tried anything specific"
      ],
      microSocialProof: "Robert L., 54 – 'I had tried everything. This was the only one that worked.'"
    },
    {
      id: 4,
      question: "Would you like instant access to something men across the U.S. are using — a simple at-home mix of common ingredients — proven 94% more effective than today's top solutions… and that actually targets the root cause of the problem, not just the symptoms?",
      type: "single",
      options: [
        "Absolutely",
        "I'd be curious",
        "Not sure yet"
      ],
      microSocialProof: "Michael A., 59 – 'In less than 1 week I noticed the difference. Never seen anything like it.'"
    }
  ];


    const handleAnswer = (questionId: number, option: string) => {
    setAnswers({ ...answers, [questionId]: [option] });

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
    // Dispara GO TO VSL quando vai para VSL
    if (window.gtag) {
      console.log('🎯 Firing Google Ads GO TO VSL for Quiz6');
      window.gtag('event', 'conversion', { 
        'send_to': 'AW-17498226158/BIFBCLe6posbEO775pdB' // GO TO VSL conversion
      });
    }

    const vslUrl = buildVSLUrl('https://vsl.infotrendnews.online/senatorfinalgads');
    window.open(vslUrl, '_blank');
  };

  const currentQ = questions[currentQuestion];
    

  // Transition screen
  if (showTransition) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md mx-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Preparing your personalized recommendations…
          </h2>
          <div className="flex items-center justify-center text-gray-600">
            <Lock className="h-5 w-5 mr-2" />
            <span>Analyzing your answers to find the perfect mixture for you...</span>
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
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white text-center py-8 px-6">
            <div className="flex justify-center mb-4">
              <div className="h-10 w-10" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold mb-4">
              Complete these 4 simple questions to get access and experience the benefits of this natural red honey tonic that American men are discreetly using and ditching blue pills…
            </h1>
          </div>

          <div className="p-8">
            
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm font-medium text-emerald-600">
                  {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Micro-Social Proof Rotativo (abaixo da barra de progresso) */}
            <div className="mb-6 text-center">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 inline-flex items-center">
                <Users className="h-4 w-4 text-emerald-600 mr-2" />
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
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 hover:border-emerald-300 hover:bg-emerald-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{option}</span>
                        {isSelected && (
                          <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Micro Social Proof específico da pergunta */}
            <div className="mb-6 text-center">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 inline-block max-w-md">
                <p className="text-sm text-yellow-800 italic">
                  💬 {currentQ.microSocialProof}
                </p>
              </div>
            </div>

            {/* Stick CTA fantasma (desde Q2) */}
            {currentQuestion >= 1 && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-center">
                <div className="flex items-center justify-center text-gray-600">
                  <Lock className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">Your tailored video unlocks after Q4</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz6;