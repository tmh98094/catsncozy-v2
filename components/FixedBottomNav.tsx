import React from 'react';
import { Home, Calendar, Scissors, Heart, MessageCircle } from 'lucide-react';
import { ViewState } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';

interface FixedBottomNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const FixedBottomNav: React.FC<FixedBottomNavProps> = ({ currentView, onNavigate }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    if (currentView !== 'home') {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      const threshold = window.innerHeight * 0.75;
      setIsVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  if (currentView === 'loading' || currentView === 'admin') return null;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className={`md:hidden fixed bottom-3 inset-x-3 z-sticky transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md text-cat-black rounded-2xl shadow-[4px_4px_0px_0px_#1a1a1a] border-4 border-cat-black p-1.5 flex justify-around items-center max-w-md mx-auto">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all ${
            currentView === 'home' ? 'text-cat-sky scale-105' : 'text-gray-500 hover:text-cat-black'
          }`}
        >
          <Home size={20} strokeWidth={currentView === 'home' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">{t.nav.home}</span>
        </button>

        <div className="w-0.5 h-7 bg-gray-200" />

        <button
          type="button"
          onClick={() => onNavigate('board')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all ${
            currentView === 'board' ? 'text-cat-tangerine scale-105' : 'text-gray-500 hover:text-cat-black'
          }`}
        >
          <Calendar size={20} strokeWidth={currentView === 'board' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">{t.nav.boardShort}</span>
        </button>

        <div className="w-0.5 h-7 bg-gray-200" />

        <button
          type="button"
          onClick={() => onNavigate('grooming')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all ${
            currentView === 'grooming' ? 'text-cat-amber scale-105' : 'text-gray-500 hover:text-cat-black'
          }`}
        >
          <Scissors size={20} strokeWidth={currentView === 'grooming' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">{t.nav.groomShort}</span>
        </button>

        <div className="w-0.5 h-7 bg-gray-200" />

        <button
          type="button"
          onClick={() => onNavigate('adopt')}
          className={`flex flex-col items-center gap-0.5 p-1.5 rounded-xl transition-all ${
            currentView === 'adopt' ? 'text-cat-red scale-105' : 'text-gray-500 hover:text-cat-black'
          }`}
        >
          <Heart size={20} strokeWidth={currentView === 'adopt' ? 3 : 2} />
          <span className="text-[10px] font-black uppercase">{t.nav.adoptShort}</span>
        </button>

        <div className="w-0.5 h-7 bg-gray-200" />

        <button
          type="button"
          onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank', 'noopener,noreferrer')}
          className="flex flex-col items-center gap-0.5 p-1.5 rounded-xl text-green-600 hover:scale-105 transition-all"
        >
          <MessageCircle size={20} strokeWidth={2.2} />
          <span className="text-[10px] font-black uppercase">{t.nav.chatShort}</span>
        </button>
      </div>
    </nav>
  );
};

export default FixedBottomNav;
