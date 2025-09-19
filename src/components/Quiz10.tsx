import React from 'react';
import { useEffect } from 'react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz10Props {
  setCurrentPage: (page: string) => void;
}

const Quiz10: React.FC<Quiz10Props> = ({ setCurrentPage }) => {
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
      console.log('🎯 Firing Google Ads GO TO VSL for Quiz10');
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
            Ditch the Blue Pills for Good — Men Over 50 Are Using This Honey Tonic Instead. The Honey Tonic That Gets You Harder, Thicker, and Back in Control
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-6 leading-tight">
            …while the women at work notice your new spark — and your wife looks at you again like you were 
          </h2>
          <p className="text-gray-600 text-sm">
            Published by Health Research Team • 3 min read
          </p>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img 
            src="https://article.updateflux.online/assets/advAng12-01.png" 
            alt="Couple relationship" 
          />
        </div>

        {/* Summary */}
        <div className="mb-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
          <p className="text-xl text-gray-900 leading-relaxed">
            <strong>SUMMARY:</strong> Over 150 million men worldwide are silently struggling with performance issues. But a strange natural ritual — centered around a unique red honey mixture — is giving hope to those who thought they were "too old" or "broken." This discovery is quietly helping men regain confidence, circulation, and desire…
          </p>
        </div>

        {/* CTA Button after Summary */}
        <div className="text-center my-8">
          <button 
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
          >
            👉 Click here for the short presentation
          </button>
        </div>

        {/* Article Content */}
        <div className="prose prose-xl max-w-none">
          <p className="text-xl text-gray-900 mb-6 leading-relaxed">
            For millions of men over 45, there's a nightmare they don't dare say out loud.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            It's that moment when your wife reaches for you… and you freeze.<br/>
            You try to make excuses — "I'm tired… maybe tomorrow."<br/>
            But she already knows.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            The look in her eyes isn't anger. It's worse.<br/>
            It's disappointment.<br/>
            Doubt.<br/>
            Like she's silently asking herself: "Is this it? Is he finished as a man?"
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            At work, your buddies make jokes about "getting old."<br/>
            You laugh along.<br/>
            But inside, it burns — because you know they're laughing at you.
          </p>

          <p className="text-xl text-gray-900 mb-6 leading-relaxed">
            If that feels too real, you're not alone.<br/>
            Experts estimate more than 150 million men worldwide are living the exact same silent humiliation.
          </p>

          <p className="text-xl text-gray-900 mb-6 font-bold leading-relaxed">
            But here's the shocking twist…
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Some men your age have quietly found a way out.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            They show up at the office with a new energy.<br/>
            Women — even younger ones — notice something different.<br/>
            And their wives look at them with the same hunger they had years ago.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            No gym.<br/>
            No $50 pills.<br/>
            No risky procedures.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            Just a simple "red honey ritual" you can do discreetly at home — a ritual restoring the one thing men fear losing most: their power.
          </p>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            The Breaking Point No One Talks About
          </h2>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Marcelo, 52, knows this pain too well.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            For years he avoided intimacy. Every night he turned away with excuses. Every morning he woke up ashamed.
          </p>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "I thought it was over. That she would eventually leave. I couldn't even look at her anymore. I felt like less of a man. Until a friend whispered something strange… about a video that explained a ritual with red honey. I didn't believe it. But I was desperate."
            </p>
            <cite className="text-gray-500 font-medium">— Marcelo, 52</cite>
          </blockquote>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            Within weeks, Marcelo's wife looked him in the eyes and asked the question he never thought he'd hear again:<br/>
            <strong>"What did you do?"</strong>
          </p>

          {/* CTA Button 2 */}
          <div className="text-center my-8">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
            >
              👉 Click here for the short presentation
            </button>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            Why Pills and Methods Always Fail
          </h2>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Doctors love to blame testosterone. Or age. Or stress.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            But recent discoveries show something far darker at work:<br/>
            a <strong>"parasite effect"</strong> silently attacking the inner lining of blood vessels.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Over time, circulation collapses exactly where men need it most.<br/>
            That's why pills only force a temporary reaction.<br/>
            They never repair the broken vessels.
          </p>

          <p className="text-xl text-gray-900 mb-6 leading-relaxed">
            And that's why men end up dependent… while the industry keeps winning.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            The red honey ritual works differently.<br/>
            It doesn't "force."<br/>
            It restores.<br/>
            It reawakens the natural flow — the part of your body most men didn't even know could be switched back on.
          </p>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            Why This Ritual Hits the Male Ego
          </h2>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Let's be real.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            It's not just about "working again."<br/>
            It's about walking into a room and owning it.<br/>
            It's about colleagues whispering, "he looks younger, what's going on with him?"<br/>
            It's about your wife's eyes turning from doubt… back to hunger.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            That's why men call this ritual a "confidence switch."
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            It doesn't just bring back performance.<br/>
            It brings back presence.
          </p>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            Voices From Men Who Tried It
          </h2>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "For years, I felt like a ghost in my own marriage. She would roll to her side every night without even trying, and I just lay there, pretending to sleep. The silence was killing me. A few days into this ritual, something shifted. One evening at dinner, she stared at me and asked, almost suspiciously, 'Are you hiding something from me?' Her eyes sparkled in a way I hadn't seen in more than a decade. That moment alone made me feel alive again."
            </p>
            <cite className="text-gray-500 font-medium">— L., 56</cite>
          </blockquote>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "I used to dread walking into the office because I felt worn down, invisible. But after starting this ritual, I couldn't believe the difference. Even the younger women in the office started teasing me, saying I must have a new girlfriend. They had no idea… the only thing that changed was me. For the first time in years, I felt powerful again, like I had my edge back."
            </p>
            <cite className="text-gray-500 font-medium">— R., 48</cite>
          </blockquote>

          <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
            <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
              "The hardest part wasn't the failure itself — it was the constant anxiety, the clock-watching, the fear of letting her down again. I'd avoid intimacy just to escape the humiliation. After this ritual, it was like a switch flipped. No more planning, no more panic. When the moment came, I was ready — naturally. The relief of finally being free from that fear… that's something you can't put a price on."
            </p>
            <cite className="text-gray-500 font-medium">— V., 53</cite>
          </blockquote>

          {/* CTA Button 3 */}
          <div className="text-center my-8">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
            >
              👉 Access is limited — watch while it’s still available.
            </button>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            What You'll Discover Inside
          </h2>

          <ul className="space-y-4 mb-8">
            <li className="text-xl text-gray-900 leading-relaxed">• The everyday "healthy" food that quietly kills stamina in 24 hours.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• Why testosterone has nothing to do with ED — and the hidden culprit that does.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• The overlooked "parasite effect" that strangles blood flow from the inside out.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• How a unique red honey — combined with two kitchen ingredients — reactivates circulation naturally.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• Why this works even if you smoke, are overweight, or live with diabetes.</li>
            <li className="text-xl text-gray-900 leading-relaxed">• The 10-day guideline men are quietly using to measure progress without stress.</li>
          </ul>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            Why You'll Never Hear This From Your Doctor
          </h2>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            Let's be blunt:<br/>
            It's not in the drug companies' best interest for you to fix this naturally.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            That's why you'll never see this on TV.<br/>
            That's why your doctor probably won't mention it.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            But men are sharing it anyway — in forums, in private groups, whispering it to trusted friends.<br/>
            Because once you feel what it's like to be fully alive again… you can't keep it to yourself.
          </p>

          {/* CTA Button 4 */}
          <div className="text-center my-8">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
            >
              👉 Click here to watch now
            </button>
          </div>

          <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
            The Bottom Line
          </h2>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            If you're over 45 and feel like your best days are behind you, you're wrong.<br/>
            You're not broken.<br/>
            You just haven't been told the truth about what's happening inside your body.
          </p>

          <p className="text-xl text-gray-900 mb-4 leading-relaxed">
            The red honey ritual is quietly helping men restore confidence, reignite desire, and spark envy from friends who wonder what changed.
          </p>

          <p className="text-xl text-gray-900 mb-8 leading-relaxed">
            And it takes just minutes.<br/>
            Done at home.<br/>
            No one has to know.
          </p>

          {/* Final CTA */}
          <div className="text-center my-12 p-8 bg-red-50 rounded-lg border-2 border-red-200">
            <button 
              onClick={handleWatchPresentation}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-lg text-xl transition-colors duration-200 shadow-lg"
            >
              👉 Watch it now. Secure your spot.
            </button>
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

export default Quiz10;