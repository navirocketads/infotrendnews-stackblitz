import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { Lock } from 'lucide-react';

const VSL: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    // Verifica se o IP está limpo via ProxyCheck
    fetch("/api/proxycheck")
      .then(res => res.json())
      .then((data: { allowed: boolean }) => {
        if (!data.allowed) {
          router.replace("/pegatroxa"); // redireciona se for proxy/vpn
        }
      });

    // Carrega o script do player
    const script = document.createElement('script');
    script.src = "https://scripts.converteai.net/d59c0ebe-8eca-4f16-bfc0-58d2b6b3a9cc/players/685064d18661c9f6777e79c6/v4/player.js";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src*="converteai.net"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Minimal Header */}
        <div className="text-center text-white mb-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Check your results:
          </h1>
        </div>

        {/* Video Player Container */}
        <div className="bg-gray-900 rounded-lg p-3 mb-8">
          <div 
            dangerouslySetInnerHTML={{
              __html: `<vturb-smartplayer id="vid-685064d18661c9f6777e79c6" style="display: block; margin: 0 auto; width: 100%;"></vturb-smartplayer>`
            }}
          />
        </div>

        {/* Security Badge */}
        <div className="text-center text-white mt-6">
          <div className="flex justify-center items-center">
            <Lock className="h-4 w-4 text-green-500 mr-2" />
            <span className="text-xs text-gray-400">SECURE & ENCRYPTED</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VSL;
