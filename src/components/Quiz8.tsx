import React, { useState, useEffect } from 'react';
import { Play, CheckCircle, Users, Clock, Shield, Award, Mail, User, Eye, Zap, Heart } from 'lucide-react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz8Props {
  setCurrentPage: (page: string) => void;
}

const Quiz8: React.FC<Quiz8Props> = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    privacy: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.privacy) {
      alert('Por favor, preencha todos os campos e aceite a política de privacidade.');
      return;
    }

    setIsSubmitting(true);

    // Simula envio do formulário
    setTimeout(() => {
      // Dispara TikTok Lead event
      if (window.ttq) {
        window.ttq.track('SubmitForm', {
          content_type: 'lead',
          content_name: 'Free Presentation Registration'
        });
      }

      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Redireciona para VSL após 2 segundos
      setTimeout(() => {
        window.location.href = 'http://vsl.infotrendnews.online/senatorfinalgads';
      }, 2000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center max-w-md mx-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Registration Successful!
          </h2>
          <p className="text-gray-600 mb-4">
            We're redirecting you to the free presentation...
          </p>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="bg-red-600 text-white inline-block px-6 py-2 rounded-full text-sm font-bold mb-6">
            🔴 FREE LIVE PRESENTATION
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Discover the 30-Second Recipe That's
            <span className="text-yellow-400"> Revolutionizing the Intimate Life</span> of Thousands of Men
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            An exclusive presentation where I'll reveal the natural method that's restoring confidence and vitality to men over 40
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column - Benefits */}
          <div className="space-y-8">

            {/* Bullet Points */}
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                In this presentation you'll discover:
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      🔥 The "Red Honey Secret" used by ancient peoples for centuries
                    </h4>
                    <p className="text-gray-600">
                      How red honey combined with 3 common ingredients found in every American home creates a powerful natural remedy that ancient civilizations used to maintain male vitality
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      ⚡ The 30-Second Morning Ritual that's changing lives
                    </h4>
                    <p className="text-gray-600">
                      The exact kitchen ingredients and simple mixing method that's restoring confidence and vitality to men within 72 hours (even if you're over 60)
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">
                      💀 Why blue pills actually WORSEN ED in the long term
                    </h4>
                    <p className="text-gray-600">
                      The disturbing truth about how prescription pills are creating permanent damage to your cardiovascular system (and the natural alternative that actually works)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Where do you want us to send the free class?
                </h2>
                <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-center text-yellow-800">
                    <Clock className="h-5 w-5 mr-2" />
                    <span className="font-semibold">Limited access - For a limited time only</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name (no last name)
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your best email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                    />
                  </div>
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="privacy"
                    checked={formData.privacy}
                    onChange={handleInputChange}
                    required
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label className="text-sm text-gray-600">
                    I have read the <button type="button" onClick={() => setCurrentPage('privacy')} className="text-blue-600 hover:underline">privacy policy</button> and agree to receive educational content or commercial communications
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white text-xl font-bold py-4 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Eye className="h-6 w-6 mr-3" />
                      I WANT TO WATCH THE FREE PRESENTATION
                    </>
                  )}
                </button>

                <div className="text-center text-sm text-gray-500">
                  <div className="flex items-center justify-center space-x-4">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 text-green-500 mr-1" />
                      <span>100% Secure</span>
                    </div>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 text-blue-500 mr-1" />
                      <span>No Spam</span>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Expert Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">About Me</h3>
            <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                My name is <strong>Marcus Silva</strong>, and just 3 years ago, I was on the verge of losing everything that mattered to me.
              </p>
              <p>
                I was a successful man in my career, but behind closed doors, I was struggling with something that was destroying my confidence and my marriage. <strong>Erectile dysfunction had taken over my life.</strong>
              </p>
              <p>
                My wife and I barely spoke anymore. The intimacy was gone. I felt like less of a man every single day. I tried everything - pills, pumps, expensive treatments - but nothing worked long-term, and the side effects were terrible.
              </p>
              <p>
                I was ready to give up when I met <strong>Dr. James Harrison</strong>, a specialist who had been studying natural remedies for men's health for over 30 years. He told me something that changed everything...
              </p>
              <p className="bg-yellow-50 border-l-4 border-yellow-400 p-6 italic">
                <strong>"Marcus, the solution isn't in a pharmacy. It's probably sitting in your kitchen right now."</strong>
              </p>
              <p>
                He introduced me to a simple recipe involving <strong>red honey and 3 other common ingredients</strong> that I already had at home. I was skeptical, but desperate enough to try anything.
              </p>
              <p>
                <strong>Within 72 hours, everything changed.</strong> The confidence returned. The intimacy with my wife was better than it had been in years. I felt like myself again - actually, better than I'd ever felt.
              </p>
              <p>
                That was the beginning of my journey to help other men who were suffering in silence, just like I was.
              </p>
              <p className="text-blue-600 font-semibold text-xl">
                <strong>My purpose is for more men to be able to apply the natural method that I tested myself, but that was developed by specialists through a study of an ancient millennial group, and that marked a before and after in the intimate life and confidence of thousands of people.</strong>
              </p>
              
              {/* CTA Button */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => {
                    document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white text-xl font-bold py-4 px-8 rounded-xl hover:from-red-700 hover:to-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center mx-auto"
                >
                  <Play className="h-6 w-6 mr-3" />
                  WATCH THE FREE PRESENTATION NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz8;