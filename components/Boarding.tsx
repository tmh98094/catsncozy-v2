import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Clock, Info } from 'lucide-react';
import { RoomType, ViewState } from '../types';
import Navbar from './Navbar';
import Footer from './Footer';
import RoomShowcase from './RoomShowcase';
import { CHECK_IN_WINDOW, CHECK_OUT_WINDOW } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface BoardingProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
  rooms: RoomType[];
}

const Boarding: React.FC<BoardingProps> = ({ onNavigate, rooms }) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.board-hero-img', {
        scale: 1.15,
        opacity: 0,
        duration: 1.0,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.board-animate', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-cat-pale-blue w-full">
      <Navbar currentView="board" onNavigate={onNavigate} />

      {/* Hero Section */}
      <div className="relative h-[32vh] md:h-[48vh] overflow-hidden border-b-4 border-cat-black mt-20">
        <img
          src={withBase('/images/torresboarding.webp')}
          alt="Luxury Cat Hotel"
          className="board-hero-img w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-cat-blue/30 flex items-center justify-center">
          <div className="board-animate bg-white/95 backdrop-blur-md p-6 md:p-8 border-4 border-cat-black rounded-3xl shadow-[8px_8px_0px_0px_#f58b05]">
            <h1 className="text-3xl md:text-5xl font-black text-center text-cat-black uppercase leading-none">
              {t.boardingPage.heroTitle}
            </h1>
          </div>
        </div>
      </div>

      {/* Cheerful Check-in/out Sticker Strip */}
      <div className="board-animate max-w-6xl mx-auto px-4 pt-8">
        <div className="bg-cat-yellow border-4 border-cat-black rounded-2xl p-4 md:p-5 shadow-[6px_6px_0px_0px_#1a1a1a] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-bold text-cat-black">
            <span className="flex items-center gap-2">
              <Clock size={18} />
              <strong>{t.hero.checkInLabel}:</strong> {CHECK_IN_WINDOW}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={18} />
              <strong>{t.hero.checkOutLabel}:</strong> {CHECK_OUT_WINDOW}
            </span>
          </div>
          <span className="text-xs md:text-sm font-black uppercase bg-white px-3 py-1 rounded-full border-2 border-cat-black">
            {t.boardingPage.extraCatBadge}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="board-animate mb-12">
          <RoomShowcase
            title={t.rooms.boardingTitle}
            subtitle={t.rooms.boardingSubtitle}
            items={rooms}
          />
        </div>

        {/* Policies Section */}
        <div className="board-animate bg-white border-4 border-cat-black rounded-3xl p-6 md:p-10 shadow-[8px_8px_0px_0px_#1a1a1a]">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-cat-blue p-3 rounded-full border-2 border-cat-black">
              <Info size={28} />
            </div>
            <h2 className="text-2xl md:text-3xl font-black uppercase">{t.boardingPage.policiesTitle}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 text-sm leading-relaxed text-gray-700">
            <div className="space-y-8">
              <div>
                <h4 className="font-black text-lg mb-2 text-cat-black border-b-2 border-gray-200 pb-1">
                  A. Admission &amp; Health
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li><span className="font-bold text-gray-800">Vaccinations:</span> Must be fully vaccinated with proof. No sick cats admitted.</li>
                  <li><span className="font-bold text-gray-800">Parasites:</span> Must be flea/tick free. <span className="text-cat-red font-bold">RM30 surcharge</span> if found.</li>
                  <li><span className="font-bold text-gray-800">Behavior:</span> Aggressive cats not accepted. RM30 handling fee for aggressive behavior.</li>
                  <li><span className="font-bold text-gray-800">Kittens (under 6mo):</span> Must complete full vaccination series.</li>
                  <li><span className="font-bold text-gray-800">Seniors (12yr+):</span> Vet note required if boosters are skipped.</li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-lg mb-2 text-cat-black border-b-2 border-gray-200 pb-1">
                  B. General Policies
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li><span className="font-bold text-gray-800">Food:</span> Owners encouraged to provide own food. Premium kibbles provided otherwise.</li>
                  <li><span className="font-bold text-gray-800">Rooms:</span> Private rooms only. No sharing with unrelated cats.</li>
                  <li><span className="font-bold text-gray-800">Medical:</span> Staff will administer meds if labeled. Emergency vet fees are owner's responsibility.</li>
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-cat-cream p-6 rounded-2xl border-3 border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]">
                <h4 className="font-black text-lg mb-2 text-cat-black">C. Boarding Check-in/out</h4>
                <ul className="space-y-1 text-cat-black font-bold">
                  <li>{t.hero.checkInLabel}: {CHECK_IN_WINDOW}</li>
                  <li>{t.hero.checkOutLabel}: {CHECK_OUT_WINDOW}</li>
                  <li className="text-xs font-medium text-gray-600 pt-1">
                    *Early check-in/Late check-out subject to availability &amp; fees.
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-black text-lg mb-2 text-cat-black border-b-2 border-gray-200 pb-1">
                  D. Booking &amp; Deposits
                </h4>
                <ul className="list-disc pl-5 space-y-2 text-gray-600">
                  <li><span className="font-bold text-gray-800">Deposit:</span> 50% non-refundable deposit required.</li>
                  <li><span className="font-bold text-gray-800">Cancellation:</span> Forfeit deposit if cancelled less than 72hrs prior.</li>
                  <li><span className="font-bold text-gray-800">Balance:</span> Remaining 50% due upon check-in.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Boarding;
