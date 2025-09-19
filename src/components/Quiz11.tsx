import React from 'react';
import { useEffect } from 'react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz11Props {
  setCurrentPage: (page: string) => void;
}

const Quiz11: React.FC<Quiz11Props> = ({ setCurrentPage }) => {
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
      console.log('🎯 Firing Google Ads GO TO VSL for Quiz11');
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
            I Tried the 87¢ Natural Blue Pill — And Here's What Happened
          </h1>
          <p className="text-gray-600 text-sm">
            By Staff Writer | Today
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src="https://article.updateflux.online/assets/adv2-img1.png" 
            alt="Middle-aged man thoughtful; distant couple in bed" 
            className="w-full rounded-lg"
          />
        </div>

        {/* Summary */}
        <div className="mb-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
          <p className="text-xl text-gray-900 leading-relaxed">
            <strong>SUMMARY:</strong> A low-cost natural mixture — nicknamed the "red honey ritual" — is gaining attention for helping men feel confident again without pills or procedures. Below is one man's experience and what he discovered along the way.
          </p>
        </div>

        {/* CTA Button after Summary */}
        <div className="text-center my-8">
          <button 
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
          >
            👉 Watch it now whie it is still available
          </button>
          <p className="text-sm text-gray-600 mt-2">Watch the short presentation</p>
        </div>

        {/* Article Content */}
        <div className="prose prose-xl max-w-none">
          <p className="text-xl text-gray-900 mb-6 leading-relaxed">
            A text popped up from my buddy with a strange link: "Man, you won't believe this. A natural recipe that works like Blue Pills — and it costs less than a dollar."
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            My first thought? "Sucker." I was sure it was some weak home remedy that would leave him frustrated.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            I dismissed it instantly. But the idea stuck in my mind — a result that valuable, for a price that low, felt like a glitch in the matrix. I had to know if it was a trap… or a once-in-a-lifetime discovery.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            I forgot all about it until my anniversary trip with my wife. We were both looking forward to the evening in the jacuzzi. But when the moment came, my body failed me. Despite her best efforts, nothing happened.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            The silence afterward was worse than the failure itself. She gently touched my shoulder, whispered "it's okay"… and walked away. That's when I decided to finally do something about it.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Paying $40 or $50 for a single pill at the pharmacy felt outrageous. So I went back to my friend's message and decided to look deeper into this red honey ritual — and its almost impossible claim: the same results men pay hundreds for, but with a natural recipe that costs about 87¢ per serving.
          </p>

          <p className="text-xl text-gray-900 mb-6 font-bold leading-relaxed">
            The math stopped me cold.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Pharmacies charge $50 for one pill. This natural mixture costs less than a dollar.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            The price gap was so huge, it felt like daylight robbery. I had to know the truth.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            I started digging. What I found were hundreds of men talking about it quietly in forums, even posting their own experiences on YouTube.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            This wasn't a scam. It was a secret.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            And at that point, it became a test of intelligence. For less than the price of a cup of coffee, passing up this opportunity would have made me the biggest fool of all.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Honestly, I was bracing for disappointment. But the opposite happened.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            The ritual took just minutes — mixing a special type of red honey with two simple ingredients. And the first time I tried it, I couldn't believe what happened.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Instead of fear, I felt calm. Instead of waiting to fail, I was actually anticipating being with my wife again. It was like stepping back into my 20s. And yes — my wife noticed.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            I only had one thought afterward: why didn't I discover this sooner?
          </p>

          {/* CTA Button 2 */}
          <div className="text-center my-8">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
            >
              👉 Discover how men are using the red honey ritual today.
            </button>
            <p className="text-sm text-gray-600 mt-2">Click here to see the details</p>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            It Destroyed Every Doubt I Had
          </h2>

          <ul className="space-y-4 mb-8">
            <li className="text-xl text-gray-900 leading-relaxed">• <strong>"87¢ must be weak."</strong> Wrong — it worked stronger than I imagined.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• <strong>"It'll take forever."</strong> Not true — I felt it within days.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• <strong>"Just more hype."</strong> I saw review after review from men saying the same thing.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• <strong>"It's complicated."</strong> Easier than making a cup of coffee.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• <strong>"If it fails, I'm stuck."</strong> The method explains exactly how to adjust until it works.</li>
          </ul>

          {/* Red Honey Image */}
          <div className="mb-8 text-center">
            <img 
              src="https://article.updateflux.online/assets/adv2-img2.png" 
              alt="Close-up of red honey mixture being poured" 
            
            />
            <p className="text-sm text-gray-500 mt-2 italic">Close-up of red honey mixture being poured</p>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            Real Men. Real Stories.
          </h2>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "I was embarrassed to even try anything new… but just a few days into this ritual my wife literally stopped me mid-dinner and asked, 'What changed in you?' The spark in her eyes said everything. For the first time in years, I felt like the man I used to be."
            </p>
            <cite className="text-gray-500 font-medium">— Mark, 56</cite>
          </blockquote>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "I've spent hundreds on pills that gave me headaches and nothing else. This cost me less than a dollar a day — and what I got back was priceless. My confidence, my marriage, and honestly… my pride as a man. No side effects, no shame, just results."
            </p>
            <cite className="text-gray-500 font-medium">— Robert, 52</cite>
          </blockquote>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "It almost felt unreal that something so simple worked this well. That night, for the first time in years, I wasn't worried about failing. I was actually excited to be with my wife again. We laughed, we connected, and the look on her face afterward… I'll never forget it."
            </p>
            <cite className="text-gray-500 font-medium">— David, 49</cite>
          </blockquote>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            The message is crystal clear: this ritual does exactly what it promises. Failure feels bad. Regret feels worse. And the heaviest burden of all is knowing you saw the solution right here and walked away.
          </p>

          {/* Final CTA */}
          <div className="text-center my-12 p-8 bg-red-50 rounded-lg border-2 border-red-200">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-lg text-xl transition-colors duration-200 shadow-lg"
            >
              👉 See the short video revealing the red honey ritual now.
            </button>
            <p className="text-sm text-gray-600 mt-2">Get to know it now</p>
          </div>

          <div className="text-center text-sm text-gray-500 mt-8 p-4 bg-gray-100 rounded-lg">
            <p>
              <strong>Editorial Note:</strong> This article is for informational purposes only. It highlights a natural approach men over 45 are quietly using to restore confidence, circulation, and vitality. Always consult your doctor if you have a medical condition.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz11;