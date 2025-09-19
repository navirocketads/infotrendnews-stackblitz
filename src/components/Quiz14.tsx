import React, { useEffect } from 'react';
import { buildVSLUrl } from '../utils/trafficParams';

interface Quiz14Props {
  setCurrentPage: (page: string) => void;
}

const Quiz14: React.FC<Quiz14Props> = ({ setCurrentPage }) => {
  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'conversion', {
        send_to: 'AW-17498226158/GvSVCPqyposbEO775pdB',
      });
    }
  }, []);

  const handleWatchPresentation = () => {
    if (window.gtag) {
      console.log('🎯 Firing Google Ads GO TO VSL for Quiz14');
      window.gtag('event', 'conversion', {
        send_to: 'AW-17498226158/BIFBCLe6posbEO775pdB',
      });
    }

    const vslUrl = buildVSLUrl(
      'https://vsl.infotrendnews.online/senatorfinalgads'
    );
    window.location.href = vslUrl;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gray-100 border-b border-gray-200 py-4 px-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-green-500 text-2xl mr-3">✱</span>
            <span className="text-gray-800 font-semibold text-lg">
              SELF-CARE TIPS
            </span>
          </div>
          <div className="flex items-center">
            <span className="text-2xl mr-2">🇺🇸</span>
            <span className="text-gray-800 font-semibold text-lg">
              Trending in the US
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Article Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 leading-tight">
            I CAN’T BELIEVE THIS $0.87 RED HONEY MADE ME GET THIS RESULTS -
            BETTER THAN VIAGRA AND TADALAFIL
          </h1>
          <p className="text-gray-600 text-sm">By Staff Writer | Today</p>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <img
            src="https://article.updateflux.online/assets/adv2-img1.png"
            alt="Viagra / Red Honey comparison"
            className="w-full rounded-lg"
          />
        </div>

        {/* Summary */}
        <div className="mb-8 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
          <p className="text-xl text-gray-900 leading-relaxed">
            <strong>SUMMARY:</strong> A SIMPLE 30 SECOND TRICK - CALLED “THE RED
            HONEY SECRET” – IS MAKING HARVARD EXPERTS SCARED OF HOW MAN OVER
            40’s ARE GETTING 30 TO 50 MINUTES ERECTION.
          </p>
        </div>

        {/* CTA (igual ao Quiz11) */}
        <div className="text-center my-8">
          <button
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
          >
            👉 Watch it now whie it is still available
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Watch the short presentation
          </p>
        </div>

        <p className="text-xl text-gray-900 mb-6 leading-relaxed">
          A friend of mine, Jacob, called me to his desk while we were working
          and said “Have you seen this new red honey trick? Looks like it's some
          type of new ED miracle”.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          Jacob was aware of my ED problem and I thought it was just one hundred
          of his jokes with something that made me feel like shit.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          I answered him: “Jacob, fuck off. Stop playing with this”. No way I
          was going to bet on some strange new trick I’ve never seen before.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          Little did I know that it was the one and only solution to the worst
          problem I ever had in my entire life.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          But, for the first time, I kept thinking of this new trick… “How could
          a red honey trick finally solve my ED?”... It didn’t make sense for me
          at all.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          So I gave up. It was just 87 cents to do this trick… I was so afraid
          of never getting my masculinity back, of never making my wife happy
          with my presence again. I had to give it a shot.
        </p>
        <p className="text-xl text-gray-900 mb-8 leading-relaxed">
          I was tired of paying 40$, 50$ every time I wanted to have sex with my
          wife… And the worst part was that most of the time, not even viagra
          and tadalafil made it hard.
        </p>

        <p className="text-xl text-gray-900 mb-6 font-bold leading-relaxed">
          THE SIMPLE MATH I MADE WAS
        </p>

        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          Pharmacies charge 40$ for one single pill that never fix my problem,
          it just solves it for some minutes and it’s over again. What could I
          lose if I tried this cheap trick? I had nothing left to lose… My
          masculinity and my dignity were already over.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          But just to make sure of what I was doing, I started searching for
          people talking about this red honey trick on the internet. I found
          thousands of men talking about it on some forums and it turned out
          they were really saying it worked pretty well and talking about how
          their wives were looking forward to having sex with them again… I
          couldn’t even remember the last time my wife really wanted to go to
          bed with me.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          To be honest, I was almost sure this was just some other fake promise
          over the thousands of miracles sold on the internet. But the opposite
          happened.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          When I first started this ritual, I thought “It’s been months since
          the last time I had a decent erection, no way it will work great on
          me.”. Turns out that, again, I was wrong. On the fourth day using this
          trick, I woke up with a morning wood I used to have in my 20’s. Even
          my wife was surprised with it.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          I couldn’t let this opportunity pass. So me and my wife did something
          we even forgot we used to make… we had morning sex. The moment we
          started, I was already anxious just waiting for the moment it would
          come down and once more, I would make her sad and unsatisfied again.
          But it kept going over and it looked like I would be rock hard
          forever…
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          When we finished, the only feeling that came to my mind was “I did it,
          I finally did it”. For the first time in months I made my wife
          satisfied with a <strong>30 MINUTE SEX</strong>.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          Later, my wife came to me and said “What are you doing that made you
          get like that? I haven't seen that since our marriage” So I showed her
          the trick I’ve been doing for the last few days and she was scared at
          how simple and fast it was, and of course, on how effective it
          actually was.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          So one last thing came to my mind: How come I never found this trick
          before?
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          The video you are about to watch will disappear in 4 hours due to its
          threat to the big pharma industry that will lose millions of dollars
          with this trick.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          If you are finally ready to make your bedroom a place of happiness and
          pleasure and forget the time when it was a place where you made your
          wife sad, unsatisfied and a reminder of your sexual impotence.
        </p>
        <p className="text-xl text-gray-900 mb-4 leading-relaxed">
          And there, you won’t learn only the red honey trick… You will finally
          learn the trick many porn actors use to keep on going for more than 3
          rounds in a row and make your wife crazy just by thinking on how you
          satisfy her.
        </p>
        <p className="text-xl text-gray-900 mb-8 leading-relaxed">
          Click the link below and have fun. You can thank me later.
        </p>

        {/* CTA meio (igual ao Quiz11) */}
        <div className="text-center my-8">
          <button
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg"
          >
            👉 Discover how men are using the red honey ritual today.
          </button>
          <p className="text-sm text-gray-600 mt-2">
            Click here to see the details
          </p>
        </div>

        <h2 className="text-4xl font-black text-gray-900 mb-6 mt-12 leading-tight">
          Real Men. Real Stories.
        </h2>

        <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
          <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
            "I was embarrassed to even try anything new… but just a few days
            into this ritual my wife literally stopped me mid-dinner and asked,
            'What changed in you?' The spark in her eyes said everything. For
            the first time in years, I felt like the man I used to be."
          </p>
          <cite className="text-gray-500 font-medium">— Mark, 56</cite>
        </blockquote>

        <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
          <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
            "I've spent hundreds on pills that gave me headaches and nothing
            else. This cost me less than a dollar a day — and what I got back
            was priceless. My confidence, my marriage, and honestly… my pride as
            a man. No side effects, no shame, just results."
          </p>
          <cite className="text-gray-500 font-medium">— Robert, 52</cite>
        </blockquote>

        <blockquote className="border-l-4 border-yellow-400 pl-6 my-8 bg-yellow-50 p-6 rounded-r-lg">
          <p className="text-xl text-gray-900 italic mb-4 leading-relaxed">
            "It almost felt unreal that something so simple worked this well.
            That night, for the first time in years, I wasn't worried about
            failing. I was actually excited to be with my wife again. We
            laughed, we connected, and the look on her face afterward… I'll
            never forget it."
          </p>
          <cite className="text-gray-500 font-medium">— David, 49</cite>
        </blockquote>

        <p className="text-xl text-gray-900 mb-8 leading-relaxed">
          The message is crystal clear: this ritual does exactly what it
          promises. Failure feels bad. Regret feels worse. And the heaviest
          burden of all is knowing you saw the solution right here and walked
          away.
        </p>

        {/* CTA final (igual ao bloco final do 11) */}
        <div className="text-center my-12 p-8 bg-red-50 rounded-lg border-2 border-red-200">
          <button
            onClick={handleWatchPresentation}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-12 rounded-lg text-xl transition-colors duration-200 shadow-lg"
          >
            👉 See the short video revealing the red honey ritual now.
          </button>
          <p className="text-sm text-gray-600 mt-2">Get to know it now</p>
        </div>
      </div>
    </div>
  );
};

export default Quiz14;
