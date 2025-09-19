import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import Checkout from './components/Checkout';
import Quiz5 from './components/Quiz5';
import Quiz6 from './components/Quiz6';
import Quiz7 from './components/Quiz7';
import Quiz8 from './components/Quiz8';
import Quiz9 from './components/Quiz9';
import Quiz10 from './components/Quiz10';
import Quiz11 from './components/Quiz11';
import Quiz12 from './components/Quiz12';
import Quiz14 from './components/Quiz14';
import VSL from './components/VSL';
import VSLPEGATROXA from './components/VSLPEGATROXA';
import PersonalizedProduct from './components/PersonalizedProduct';
import UpsellPage from './components/UpsellPage';
import Upsell2Page from './components/Upsell2Page';
import Upsell3Page from './components/Upsell3Page';
import Downsell1Page from './components/Downsell1Page';
import Downsell2Page from './components/Downsell2Page';
import Downsell3Page from './components/Downsell3Page';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import RefundPolicy from './components/RefundPolicy';
import CookiePolicy from './components/CookiePolicy';
import ProxyDebug from './components/ProxyDebug';
import PurchasePage from './components/PurchasePage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Listen for hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      console.log('🔄 Hash changed to:', hash);

      if (
        hash === '#/upsell1' ||
        hash === '#!/upsell1' ||
        hash.includes('/upsell1')
      ) {
        console.log('✅ UPSELL1 HASH DETECTED');
        setCurrentPage('upsell');
      } else if (
        hash === '#/upsell2' ||
        hash === '#!/upsell2' ||
        hash.includes('/upsell2')
      ) {
        console.log('✅ UPSELL2 HASH DETECTED');
        setCurrentPage('upsell2');
      } else if (
        hash === '#/upsell3' ||
        hash === '#!/upsell3' ||
        hash.includes('/upsell3')
      ) {
        console.log('✅ UPSELL3 HASH DETECTED');
        setCurrentPage('upsell3');
      } else if (
        hash === '#/downsell1' ||
        hash === '#!/downsell1' ||
        hash.includes('/downsell1')
      ) {
        console.log('✅ DOWNSELL1 HASH DETECTED');
        setCurrentPage('downsell1');
      } else if (
        hash === '#/downsell2' ||
        hash === '#!/downsell2' ||
        hash.includes('/downsell2')
      ) {
        console.log('✅ DOWNSELL2 HASH DETECTED');
        setCurrentPage('downsell2');
      } else if (
        hash === '#/downsell3' ||
        hash === '#!/downsell3' ||
        hash.includes('/downsell3')
      ) {
        console.log('✅ DOWNSELL3 HASH DETECTED');
        setCurrentPage('downsell3');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Detect URL parameters on app load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const path = window.location.pathname;
    const hash = window.location.hash;

    console.log('🔍 DEBUGGING ROUTE DETECTION:');
    console.log('   - Full URL:', window.location.href);
    console.log('   - Pathname:', path);
    console.log('   - Hash:', hash);
    console.log('   - Search params:', params.toString());

    // Check for hash routes first
    if (
      hash === '#/upsell1' ||
      hash === '#!/upsell1' ||
      hash.includes('/upsell1')
    ) {
      console.log('✅ UPSELL1 HASH ROUTE DETECTED');
      setCurrentPage('upsell');
      return;
    }

    if (
      hash === '#/upsell2' ||
      hash === '#!/upsell2' ||
      hash.includes('/upsell2')
    ) {
      console.log('✅ UPSELL2 HASH ROUTE DETECTED');
      setCurrentPage('upsell2');
      return;
    }

    if (
      hash === '#/upsell3' ||
      hash === '#!/upsell3' ||
      hash.includes('/upsell3')
    ) {
      console.log('✅ UPSELL3 HASH ROUTE DETECTED');
      setCurrentPage('upsell3');
      return;
    }

    if (
      hash === '#/downsell1' ||
      hash === '#!/downsell1' ||
      hash.includes('/downsell1')
    ) {
      console.log('✅ DOWNSELL1 HASH ROUTE DETECTED');
      setCurrentPage('downsell1');
      return;
    }

    if (
      hash === '#/downsell2' ||
      hash === '#!/downsell2' ||
      hash.includes('/downsell2')
    ) {
      console.log('✅ DOWNSELL2 HASH ROUTE DETECTED');
      setCurrentPage('downsell2');
      return;
    }

    if (
      hash === '#/downsell3' ||
      hash === '#!/downsell3' ||
      hash.includes('/downsell3')
    ) {
      console.log('✅ DOWNSELL3 HASH ROUTE DETECTED');
      setCurrentPage('downsell3');
      return;
    }

    if (
      hash === '#/downsell3' ||
      hash === '#!/downsell3' ||
      hash.includes('/downsell3')
    ) {
      console.log('✅ DOWNSELL3 HASH ROUTE DETECTED');
      setCurrentPage('downsell3');
      return;
    }

    // Check for purchase page (multiple ways)
    if (
      path === '/purchase' ||
      path.includes('purchase') ||
      hash === '#purchase' ||
      params.get('page') === 'purchase'
    ) {
      console.log('✅ PURCHASE PAGE DETECTED - Setting page to purchase');
      setCurrentPage('purchase');
      return;
    } else if (params.get('page') === 'personalized-product') {
      console.log('✅ PERSONALIZED PRODUCT PAGE DETECTED');
      setCurrentPage('personalized-product');
      return;
    } else if (params.get('page') === 'upsell') {
      console.log('✅ UPSELL PAGE DETECTED');
      setCurrentPage('upsell');
      return;
    } else if (params.has('debug')) {
      console.log('✅ DEBUG PAGE DETECTED');
      setCurrentPage('proxydebug');
      return;
    } else if (params.get('quiz') === '2') {
      console.log('✅ QUIZ 2 DETECTED');
      setCurrentPage('quiz5');
      return;
    } else if (params.get('quiz') === '3') {
      console.log('✅ QUIZ 3 DETECTED');
      setCurrentPage('quiz6');
      return;
    } else if (params.get('quiz') === '4') {
      console.log('✅ QUIZ 4 DETECTED');
      setCurrentPage('quiz7');
      return;
    } else if (params.get('quiz') === '5') {
      console.log('✅ QUIZ 5 DETECTED');
      setCurrentPage('quiz5');
      return;
    } else if (params.get('quiz') === '6' || params.get('QUIZ') === '6') {
      console.log('✅ QUIZ 6 DETECTED');
      setCurrentPage('quiz6');
      return;
    } else if (params.get('quiz') === '8' || params.get('QUIZ') === '8') {
      console.log('✅ QUIZ 8 DETECTED');
      setCurrentPage('quiz9');
      return;
    } else if (params.get('quiz') === '9' || params.get('QUIZ') === '9') {
      console.log('✅ QUIZ 9 DETECTED');
      setCurrentPage('quiz9');
      return;
    } else if (params.get('quiz') === '10' || params.get('QUIZ') === '10') {
      console.log('✅ QUIZ 10 DETECTED');
      setCurrentPage('quiz10');
      return;
    } else if (params.get('quiz') === '11' || params.get('QUIZ') === '11') {
      console.log('✅ QUIZ 11 DETECTED');
      setCurrentPage('quiz11');
      return;
    } else if (params.get('quiz') === '12' || params.get('QUIZ') === '12') {
      console.log('✅ QUIZ 12 DETECTED');
      setCurrentPage('quiz12');
      return;
    } else if (params.get('quiz') === '14' || params.get('QUIZ') === '14') {
      console.log('✅ QUIZ 14 DETECTED');
      setCurrentPage('quiz14');
      return;
    } else {
      console.log('✅ DEFAULT - Setting page to home');
      setCurrentPage('home');
    }
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'checkout':
        return <Checkout setCurrentPage={setCurrentPage} />;
      case 'purchase':
        return <PurchasePage setCurrentPage={setCurrentPage} />;
      case 'personalized-product':
        return <PersonalizedProduct setCurrentPage={setCurrentPage} />;
      case 'upsell':
        return <UpsellPage />;
      case 'upsell2':
        return <Upsell2Page />;
      case 'upsell3':
        return <Upsell3Page />;
      case 'downsell1':
        return <Downsell1Page />;
      case 'downsell2':
        return <Downsell2Page />;
      case 'downsell3':
        return <Downsell3Page />;
      case 'quiz5':
        return <Quiz5 setCurrentPage={setCurrentPage} />;
      case 'quiz6':
        return <Quiz6 setCurrentPage={setCurrentPage} />;
      case 'quiz7':
        return <Quiz7 setCurrentPage={setCurrentPage} />;
      case 'quiz8':
        return <Quiz8 setCurrentPage={setCurrentPage} />;
      case 'quiz9':
        return <Quiz9 setCurrentPage={setCurrentPage} />;
      case 'quiz10':
        return <Quiz10 setCurrentPage={setCurrentPage} />;
      case 'quiz11':
        return <Quiz11 setCurrentPage={setCurrentPage} />;
      case 'quiz12':
        return <Quiz12 setCurrentPage={setCurrentPage} />;
      case 'quiz14':
        return <Quiz14 setCurrentPage={setCurrentPage} />;
      case 'vsl':
        return <VSL setCurrentPage={setCurrentPage} />;
      case 'vslPEGATROXA':
        return <VSLPEGATROXA setCurrentPage={setCurrentPage} />;
      case 'proxydebug':
        return <ProxyDebug />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsOfService />;
      case 'refund':
        return <RefundPolicy />;
      case 'cookies':
        return <CookiePolicy />;
      case 'pegatroxa':
        return (
          <div className="min-h-screen bg-emerald-500 flex items-center justify-center text-white text-2xl">
            Access Blocked
          </div>
        );
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'upsell' &&
        currentPage !== 'upsell2' &&
        currentPage !== 'upsell3' &&
        currentPage !== 'downsell1' &&
        currentPage !== 'downsell2' &&
        currentPage !== 'downsell3' &&
        currentPage !== 'quiz10' &&
        currentPage !== 'quiz11' &&
        currentPage !== 'quiz12' && (
          <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        )}
      <main>{renderPage()}</main>
      {currentPage !== 'upsell' &&
        currentPage !== 'upsell2' &&
        currentPage !== 'upsell3' &&
        currentPage !== 'downsell1' &&
        currentPage !== 'downsell2' &&
        currentPage !== 'downsell3' && (
          <Footer setCurrentPage={setCurrentPage} />
        )}
    </div>
  );
}

export default App;
