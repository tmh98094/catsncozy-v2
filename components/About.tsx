import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart, MapPin, Quote } from 'lucide-react';
import { GalleryItem, ViewState } from '../types';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface AboutProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
  gallery: GalleryItem[];
}

const About: React.FC<AboutProps> = ({ onNavigate, gallery }) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      <Navbar currentView="about" onNavigate={onNavigate} />

      <div className="pt-32 pb-12 px-4 text-center max-w-4xl mx-auto">
        <h1 className="about-animate text-4xl md:text-7xl font-black uppercase mb-6 text-cat-black">
          {t.aboutPage.titleTop} <span className="text-cat-sky">{t.aboutPage.titleAccent}</span>{' '}
          {t.aboutPage.titleEnd}
        </h1>
        <p className="about-animate text-xl md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto italic">
          {t.aboutPage.tagline}
        </p>
      </div>

      <div className="about-animate max-w-3xl mx-auto px-4 mb-20">
        <div className="bg-cat-cream rounded-3xl p-8 md:p-10 border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a]">
          <h3 className="text-3xl md:text-4xl font-black uppercase text-center mb-10">
            {t.aboutPage.founderHeading}
          </h3>

          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="shrink-0 relative mb-4 md:mb-0">
              <div className="w-52 h-52 md:w-60 md:h-60 bg-gray-200 rounded-full border-4 border-cat-black mx-auto overflow-hidden">
                <img src={withBase('/images/irene.png')} alt="Irene - Founder" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-cat-black px-8 py-1.5 rounded-full font-black text-xl border-2 border-cat-black shadow-md whitespace-nowrap">
                Irene
              </div>
            </div>

            <div className="text-lg md:text-xl text-gray-800 font-medium leading-relaxed italic text-center md:text-left">
              <Quote size={40} className="text-cat-tangerine opacity-50 mb-3 mx-auto md:mx-0" />
              <p>{t.aboutPage.founderBio}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 space-y-16">
        <div className="about-animate grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-5 text-lg text-gray-700 leading-relaxed font-medium">
            <h3 className="text-3xl font-black uppercase text-cat-black">{t.aboutPage.beginningTitle}</h3>
            <p>
              Before this space existed, our founder formed an unexpected bond with stray cats who appeared daily. At the time, she didn’t yet know how to help them fully, but their quiet companionship planted the seed for everything that followed.
            </p>
            <p>
              That experience led her to learn, to adopt, and eventually to become involved in rescue work — helping stray cats heal, build trust, and find safe, loving homes.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="rounded-3xl overflow-hidden border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] rotate-2 bg-gray-100">
              {gallery[0] && <img src={withBase(gallery[0].image)} className="w-full h-auto object-contain" alt="Beginning" />}
            </div>
          </div>
        </div>

        <div className="about-animate grid md:grid-cols-2 gap-12 items-center">
          <div className="order-1">
            <div className="rounded-3xl overflow-hidden border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] -rotate-2 bg-gray-100">
              {gallery[1] && <img src={withBase(gallery[1].image)} className="w-full h-auto object-contain" alt="Realization" />}
            </div>
          </div>
          <div className="order-2 space-y-5 text-lg text-gray-700 leading-relaxed font-medium">
            <h3 className="text-3xl font-black uppercase text-cat-black">{t.aboutPage.realizationTitle}</h3>
            <p>
              Through years of hands-on care, one truth became clear: cats thrive when they are understood on their own terms. They need calm over noise, routine over disruption, and environments designed with their needs in mind.
            </p>
            <p>
              Standard boarding often treats cats like small dogs. We knew there had to be a better way. A place where "scaredy cats" could feel safe, and energetic ones could explore.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <Heart size={40} className="text-cat-red fill-current animate-bounce" />
        </div>

        <div className="about-animate bg-cat-black text-white p-10 md:p-12 rounded-3xl text-center shadow-[10px_10px_0px_0px_#F6D110] border-4 border-cat-black">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6">{t.aboutPage.promiseTitle}</h2>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto leading-relaxed italic">
            "This is more than just a cat hotel. It is a space shaped by love and rescue experience, created by cat parents, and designed entirely for cats."
          </p>
          <div className="flex items-center justify-center gap-2 mt-8 text-cat-yellow font-bold text-lg">
            <MapPin /> {t.aboutSection.location}
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default About;
