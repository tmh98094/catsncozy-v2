import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import {
  Activity,
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Heart,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  PawPrint,
  Quote,
  Shield,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import RoomShowcase from './RoomShowcase';
import { calculateAge } from '../utils/ageCalculator';
import { Cat, GalleryItem, RoomType, Testimonial, ViewState } from '../types';
import {
  CHECK_IN_WINDOW,
  CHECK_OUT_WINDOW,
  WHATSAPP_NUMBER,
} from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface HeroProps {
  onNavigate: (view: ViewState) => void;
  cats: Cat[];
  testimonials: Testimonial[];
  aboutGallery: GalleryItem[];
  rooms: RoomType[];
}

const PENANG_ADDRESS = '2C-3 Tingkat Kenari, Desaria, 11900 Bayan Lepas, Penang';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=2C-3+Tingkat+Kenari,+Desaria,+11900+Bayan+Lepas,+Penang';
const WAZE_URL =
  'https://waze.com/ul?q=2C-3%20Tingkat%20Kenari%2C%20Desaria%2C%2011900%20Bayan%20Lepas%2C%20Penang&navigate=yes';
const GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=2C-3+Tingkat+Kenari,+Desaria,+11900+Bayan+Lepas,+Penang&t=&z=16&ie=UTF8&iwloc=&output=embed';

const Hero: React.FC<HeroProps> = ({ onNavigate, cats, aboutGallery, rooms }) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeAboutImage, setActiveAboutImage] = useState(0);
  const [activeProcess, setActiveProcess] = useState<'boarding' | 'grooming' | 'adoption'>('boarding');
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const [addressCopied, setAddressCopied] = useState(false);

  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Hero Entry Animations
      gsap.from('.hero-logo', {
        opacity: 0,
        y: 28,
        scale: 0.96,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 20,
        duration: 0.55,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-btn', {
        opacity: 0,
        y: 26,
        scale: 0.95,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.25,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-sticker-bar', {
        opacity: 0,
        y: 24,
        duration: 0.55,
        delay: 0.4,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-paw', {
        opacity: 0,
        scale: 0.6,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.35,
        ease: 'back.out(1.7)',
        clearProps: 'transform,opacity',
      });

      // Scroll-Triggered Section Reveals (once: true + clearProps keeps hover/rotate intact)
      gsap.from('.about-badge', {
        scrollTrigger: { trigger: '#about', start: 'top 86%', once: true },
        x: -24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.about-heading', {
        scrollTrigger: { trigger: '#about', start: 'top 84%', once: true },
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.about-quote', {
        scrollTrigger: { trigger: '.about-quote', start: 'top 88%', once: true },
        y: 36,
        opacity: 0,
        rotation: -2,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.about-gallery-card', {
        scrollTrigger: { trigger: '#about', start: 'top 80%', once: true },
        y: 36,
        opacity: 0,
        scale: 0.95,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.features-title', {
        scrollTrigger: { trigger: '#features', start: 'top 86%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: '#features', start: 'top 82%', once: true },
        y: 36,
        opacity: 0,
        scale: 0.96,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.room-showcase', {
        scrollTrigger: { trigger: '.room-showcase', start: 'top 86%', once: true },
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.how-title', {
        scrollTrigger: { trigger: '#how-it-works', start: 'top 86%', once: true },
        y: 28,
        opacity: 0,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.process-card', {
        scrollTrigger: { trigger: '#how-it-works', start: 'top 82%', once: true },
        y: 36,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.adoption-hero-box', {
        scrollTrigger: { trigger: '#adoption-preview', start: 'top 86%', once: true },
        y: 36,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.adoption-preview-card', {
        scrollTrigger: { trigger: '#adoption-preview', start: 'top 80%', once: true },
        y: 32,
        opacity: 0,
        scale: 0.96,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.faq-item', {
        scrollTrigger: { trigger: '#faq', start: 'top 85%', once: true },
        y: 24,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.location-card', {
        scrollTrigger: { trigger: '#location', start: 'top 86%', once: true },
        y: 36,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    // Desktop Hero Background Parallax
    const handleParallax = () => {
      if (window.innerWidth < 768) return;
      const scrollY = window.scrollY;
      const heroSection = document.getElementById('hero-top');
      if (heroSection && scrollY <= heroSection.offsetHeight) {
        gsap.to('.hero-bg', {
          y: scrollY * 0.28,
          ease: 'none',
          duration: 0,
          overwrite: 'auto',
        });
      }
    };

    window.addEventListener('scroll', handleParallax, { passive: true });
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleParallax);
      window.clearTimeout(refreshTimer);
    };
  }, []);

  const nextSlide = () => setActiveAboutImage((prev) => (prev + 1) % aboutGallery.length);
  const prevSlide = () =>
    setActiveAboutImage((prev) => (prev - 1 + aboutGallery.length) % aboutGallery.length);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PENANG_ADDRESS);
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2500);
    }
  };

  const featureMeta = [
    { icon: Camera, color: 'bg-cat-yellow' },
    { icon: Activity, color: 'bg-cat-blue' },
    { icon: Home, color: 'bg-cat-orange' },
    { icon: Shield, color: 'bg-cat-green' },
    { icon: Sparkles, color: 'bg-cat-red' },
    { icon: Utensils, color: 'bg-cat-purple' },
  ];

  const featuredCats = cats.slice(0, 4);

  return (
    <div ref={containerRef} className="w-full bg-cat-pale-blue relative">
      {/* Unified Homepage Navbar */}
      <Navbar
        currentView="home"
        onNavigate={onNavigate}
        onOpenContact={() => {
          setIsContactSubmitted(false);
          setIsContactOpen(true);
        }}
        variant="transparent-top"
      />

      {/* --- HERO SECTION --- */}
      <section
        id="hero-top"
        className="relative min-h-[100dvh] w-full overflow-hidden bg-cat-pale-blue flex flex-col justify-center"
      >
        <div className="absolute inset-0 z-0 hero-bg">
          <picture className="absolute inset-0 w-full h-full">
            <source media="(max-width: 768px)" srcSet={withBase('/images/mobilehero.png')} />
            <img
              src={withBase('/images/cozybackgroundhero.png')}
              alt="Cats & Cozy sunlit orange tabby retreat"
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/35 md:hidden" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-20 w-full md:w-1/2 flex flex-col items-center justify-center px-4 md:px-8 lg:px-12 pt-24 pb-24 md:py-0">
          <h1
            className="hero-logo text-[11vw] sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-montserrat font-bold text-white tracking-[0.08em] sm:tracking-[0.1em] lowercase leading-tight whitespace-nowrap text-center"
            style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.45), -1px -1px 3px rgba(0,0,0,0.25)' }}
          >
            cats &amp; cozy
          </h1>

          <p
            className="hero-subtitle text-sm md:text-lg lg:text-xl font-montserrat font-medium text-white/95 mt-4 md:mt-5 normal-case tracking-normal leading-relaxed text-center max-w-sm md:max-w-md"
            style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.45)' }}
          >
            {t.hero.subtitle}
          </p>

          {/* 3 Primary Actions: Board, Groom, Adopt */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 mt-8 md:mt-10 w-full max-w-xs sm:max-w-lg">
            <button
              type="button"
              onClick={() => onNavigate('board')}
              className="hero-btn bg-cat-orange py-3.5 px-7 rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 shadow-lg border-2 border-cat-black flex items-center justify-center gap-2"
            >
              <PawPrint className="w-5 h-5 text-white" />
              <span className="text-base font-bold text-white uppercase tracking-wider">
                {t.hero.boardBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('grooming')}
              className="hero-btn bg-cat-yellow py-3.5 px-7 rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 shadow-lg border-2 border-cat-black flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-cat-black" />
              <span className="text-base font-bold text-cat-black uppercase tracking-wider">
                {t.hero.groomBtn}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className="hero-btn bg-white py-3.5 px-7 rounded-full transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95 shadow-lg border-2 border-cat-black flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 text-cat-red fill-current" />
              <span className="text-base font-bold text-cat-black uppercase tracking-wider">
                {t.hero.adoptBtn}
              </span>
            </button>
          </div>
        </div>

        {/* Decorative Paw Trail (Desktop) */}
        <div className="hidden md:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex-col items-center justify-center gap-8 opacity-15 z-10 pointer-events-none">
          <PawPrint className="hero-paw w-8 h-8 text-gray-700 rotate-[-25deg]" />
          <PawPrint className="hero-paw w-10 h-10 text-gray-700 rotate-[15deg] ml-6" />
          <PawPrint className="hero-paw w-7 h-7 text-gray-700 rotate-[-10deg] -ml-4" />
          <PawPrint className="hero-paw w-9 h-9 text-gray-700 rotate-[30deg] ml-8" />
          <PawPrint className="hero-paw w-8 h-8 text-gray-700 rotate-[-20deg]" />
        </div>

        {/* Quick Info Sticker Bar */}
        <div className="hero-sticker-bar absolute bottom-4 inset-x-4 z-20 flex justify-center">
          <div className="bg-white/95 backdrop-blur-md border-4 border-cat-black rounded-2xl md:rounded-full px-4 md:px-6 py-2.5 shadow-[4px_4px_0px_0px_#1a1a1a] flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs font-bold text-cat-black">
            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-cat-red" />
              {t.hero.locationBadge}
            </span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-cat-tangerine" />
              {t.hero.checkInLabel}: {CHECK_IN_WINDOW}
            </span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-cat-sky" />
              {t.hero.checkOutLabel}: {CHECK_OUT_WINDOW}
            </span>
          </div>
        </div>
      </section>

      {/* --- ABOUT US SECTION --- */}
      <section id="about" className="py-16 md:py-24 px-4 bg-cat-cream relative z-10 border-t-4 border-cat-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div className="about-badge inline-flex items-center gap-2 bg-cat-black text-white px-4 py-1.5 rounded-full font-black uppercase text-xs tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <span className="text-cat-blue">★</span> {t.aboutSection.est}
              </div>
              <div className="about-badge inline-flex items-center gap-2 bg-white border-2 border-cat-black px-4 py-1.5 rounded-full font-bold text-xs tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                <MapPin size={14} className="text-cat-red" />
                <span>{t.aboutSection.location}</span>
              </div>
            </div>

            <h2 className="about-heading text-4xl md:text-6xl font-black text-cat-black leading-[0.95] tracking-tight">
              {t.aboutSection.headingTop} <br />
              <span className="text-cat-tangerine relative inline-block">
                {t.aboutSection.headingAccent}
                <svg className="w-full h-3 -mt-1 text-cat-red opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h2>

            {/* Mobile Gallery */}
            <div className="about-gallery-card lg:hidden w-full my-6 relative">
              <div className="relative aspect-[4/5] w-full max-w-sm mx-auto rounded-3xl border-4 border-cat-black overflow-hidden bg-white shadow-[8px_8px_0px_0px_#1a1a1a]">
                {aboutGallery.map((item, idx) => (
                  <img
                    key={item.id}
                    src={withBase(item.image)}
                    alt={`Gallery ${idx + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                      idx === activeAboutImage ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                ))}
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={prevSlide}
                    className="p-2 bg-white/90 rounded-full border-2 border-cat-black shadow-md"
                  >
                    <ChevronDown className="rotate-90 w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={nextSlide}
                    className="p-2 bg-white/90 rounded-full border-2 border-cat-black shadow-md"
                  >
                    <ChevronDown className="-rotate-90 w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-serif italic text-cat-black leading-relaxed">
                {t.aboutSection.quoteLead}
              </p>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed font-medium">
                {t.aboutSection.body}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 bg-white border-2 border-cat-black px-5 py-2.5 rounded-full text-cat-red font-black uppercase text-sm tracking-wider hover:bg-cat-black hover:text-white transition-all shadow-[3px_3px_0px_0px_#1a1a1a]"
              >
                <span>{t.aboutSection.readStory}</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="about-quote relative pt-4">
              <div className="relative bg-white border-4 border-cat-black p-6 md:p-8 rounded-3xl shadow-[8px_8px_0px_0px_#1a1a1a]">
                <div className="inline-block bg-cat-black text-white px-4 py-1 rounded-lg font-black uppercase text-xs tracking-wider mb-3">
                  {t.aboutSection.promiseBadge}
                </div>
                <Quote className="absolute top-6 right-6 text-cat-yellow/35 w-12 h-12" />
                <p className="text-lg md:text-xl font-bold text-cat-black leading-relaxed italic">
                  {t.aboutSection.promiseQuote}
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Carousel Gallery */}
          <div className="about-gallery-card hidden lg:block w-full">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-3xl border-4 border-cat-black shadow-[12px_12px_0px_0px_#1a1a1a] overflow-hidden bg-cat-yellow transform rotate-2">
              {aboutGallery.map((item, idx) => (
                <img
                  key={item.id}
                  src={withBase(item.image)}
                  alt={`Gallery ${idx + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    idx === activeAboutImage ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}

              <div className="absolute inset-x-0 bottom-0 flex justify-between items-center p-4 z-20">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={prevSlide}
                  className="bg-white/90 border-2 border-cat-black p-2.5 rounded-full hover:bg-cat-yellow text-cat-black transition-colors"
                >
                  <ChevronDown className="rotate-90 w-5 h-5" />
                </button>
                <div className="flex gap-2 items-center bg-black/40 px-3 py-1.5 rounded-full">
                  {aboutGallery.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Slide ${i + 1}`}
                      onClick={() => setActiveAboutImage(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === activeAboutImage ? 'w-7 bg-cat-yellow' : 'w-2 bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={nextSlide}
                  className="bg-white/90 border-2 border-cat-black p-2.5 rounded-full hover:bg-cat-yellow text-cat-black transition-colors"
                >
                  <ChevronDown className="-rotate-90 w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR CARE & FACILITIES --- */}
      <section id="features" className="py-20 px-4 bg-cat-pale-blue border-t-4 border-cat-black">
        <div className="max-w-6xl mx-auto">
          <h3 className="features-title text-3xl md:text-5xl font-black text-center mb-12 uppercase">
            {t.features.title}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.items.map((feature, idx) => {
              const Icon = featureMeta[idx]?.icon || Camera;
              const color = featureMeta[idx]?.color || 'bg-cat-yellow';
              return (
                <div
                  key={idx}
                  className="feature-card bg-white p-6 rounded-2xl border-4 border-cat-black shadow-[5px_5px_0px_0px_#1a1a1a] hover:translate-y-[-4px] hover:shadow-[8px_8px_0px_0px_#1a1a1a] transition-all"
                >
                  <div className={`w-12 h-12 ${color} rounded-full border-2 border-cat-black flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-cat-black" />
                  </div>
                  <h4 className="text-xl font-black uppercase mb-2">{feature.title}</h4>
                  <p className="text-gray-600 font-medium text-sm leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- OUR ROOMS + INTERACTIVE STAY ESTIMATOR --- */}
      <section id="gallery" className="bg-white border-t-4 border-cat-black py-8">
        <div className="room-showcase">
          <RoomShowcase
            title={t.rooms.homeTitle}
            subtitle={t.rooms.homeSubtitle}
            items={rooms}
          />
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section id="how-it-works" className="py-20 px-4 bg-cat-yellow border-t-4 border-cat-black">
        <div className="max-w-7xl mx-auto">
          <h3 className="how-title text-3xl md:text-5xl font-black text-center mb-12 uppercase">
            {t.howItWorks.title}
          </h3>

          <div className="md:hidden flex justify-center mb-8">
            <div className="bg-white p-1.5 rounded-full border-3 border-cat-black flex gap-1.5 shadow-[4px_4px_0px_0px_#1a1a1a]">
              {(['boarding', 'grooming', 'adoption'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveProcess(tab)}
                  className={`px-4 py-2 rounded-full font-black uppercase text-xs transition-all ${
                    activeProcess === tab ? 'bg-cat-black text-white' : 'text-gray-500'
                  }`}
                >
                  {tab === 'boarding'
                    ? t.howItWorks.boardingTab
                    : tab === 'grooming'
                    ? t.howItWorks.groomingTab
                    : t.howItWorks.adoptionTab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Boarding Process */}
            <div
              className={`process-card bg-white p-7 rounded-3xl border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col justify-between ${
                activeProcess === 'boarding' ? 'block' : 'hidden md:flex'
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-cat-blue rounded-full border-2 border-cat-black flex items-center justify-center shrink-0">
                    <PawPrint className="w-7 h-7 text-cat-black" />
                  </div>
                  <h4 className="text-2xl font-black uppercase">{t.howItWorks.boardingTitle}</h4>
                </div>
                <div className="space-y-5">
                  {t.howItWorks.boardingSteps.map((item, idx) => (
                    <div key={idx} className="flex gap-3.5">
                      <div className="shrink-0 w-9 h-9 bg-cat-blue text-cat-black rounded-full border-2 border-cat-black flex items-center justify-center font-black">
                        {item.step}
                      </div>
                      <div>
                        <h5 className="font-black text-base mb-0.5">{item.title}</h5>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('board')}
                className="mt-6 w-full bg-cat-blue text-cat-black font-black uppercase text-sm py-3 rounded-xl border-2 border-cat-black hover:bg-cat-black hover:text-white transition-colors"
              >
                {t.howItWorks.boardingBtn}
              </button>
            </div>

            {/* Grooming Process */}
            <div
              className={`process-card bg-white p-7 rounded-3xl border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col justify-between ${
                activeProcess === 'grooming' ? 'block' : 'hidden md:flex'
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-cat-red rounded-full border-2 border-cat-black flex items-center justify-center shrink-0">
                    <Sparkles className="w-7 h-7 text-white fill-current" />
                  </div>
                  <h4 className="text-2xl font-black uppercase">{t.howItWorks.groomingTitle}</h4>
                </div>
                <div className="space-y-5">
                  {t.howItWorks.groomingSteps.map((item, idx) => (
                    <div key={idx} className="flex gap-3.5">
                      <div className="shrink-0 w-9 h-9 bg-cat-red text-white rounded-full border-2 border-cat-black flex items-center justify-center font-black">
                        {item.step}
                      </div>
                      <div>
                        <h5 className="font-black text-base mb-0.5">{item.title}</h5>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('grooming')}
                className="mt-6 w-full bg-cat-orange text-cat-black font-black uppercase text-sm py-3 rounded-xl border-2 border-cat-black hover:bg-cat-black hover:text-white transition-colors"
              >
                {t.howItWorks.groomingBtn}
              </button>
            </div>

            {/* Adoption Process */}
            <div
              className={`process-card bg-white p-7 rounded-3xl border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col justify-between ${
                activeProcess === 'adoption' ? 'block' : 'hidden md:flex'
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-cat-orange rounded-full border-2 border-cat-black flex items-center justify-center shrink-0">
                    <Heart className="w-7 h-7 text-white fill-current" />
                  </div>
                  <h4 className="text-2xl font-black uppercase">{t.howItWorks.adoptionTitle}</h4>
                </div>
                <div className="space-y-5">
                  {t.howItWorks.adoptionSteps.map((item, idx) => (
                    <div key={idx} className="flex gap-3.5">
                      <div className="shrink-0 w-9 h-9 bg-cat-orange text-white rounded-full border-2 border-cat-black flex items-center justify-center font-black">
                        {item.step}
                      </div>
                      <div>
                        <h5 className="font-black text-base mb-0.5">{item.title}</h5>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('adopt')}
                className="mt-6 w-full bg-cat-green text-cat-black font-black uppercase text-sm py-3 rounded-xl border-2 border-cat-black hover:bg-cat-black hover:text-white transition-colors"
              >
                {t.howItWorks.adoptionBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- ADOPTION ADVOCACY + LIVE CATS PREVIEW --- */}
      <section id="adoption-preview" className="relative py-20 px-4 bg-cat-orange border-t-4 border-cat-black overflow-hidden">
        {cats.length > 0 && (
          <div className="absolute inset-0 z-0 overflow-hidden opacity-15 pointer-events-none">
            <div className="flex absolute top-8 left-0 animate-marquee gap-16">
              {[...cats, ...cats].map((cat, idx) => (
                <div key={`r1-${idx}`} className="w-32 h-32 md:w-44 md:h-44 rounded-3xl overflow-hidden border-4 border-white transform rotate-3 bg-white shrink-0">
                  <img src={withBase(cat.image)} className="w-full h-full object-cover" alt="" />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          <div className="adoption-hero-box max-w-3xl mx-auto text-center">
            <div className="inline-block bg-white text-cat-red px-6 py-2 rounded-full border-2 border-cat-black font-black uppercase tracking-widest mb-6 shadow-[4px_4px_0px_0px_#1a1a1a]">
              {t.adoptionAdvocacy.pill}
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-[4px_4px_0px_#1a1a1a] leading-tight uppercase">
              {t.adoptionAdvocacy.heading}
            </h2>
            <p className="text-base md:text-xl font-bold text-cat-black leading-relaxed bg-white/95 p-6 rounded-3xl border-4 border-cat-black shadow-[6px_6px_0px_0px_#1a1a1a]">
              {t.adoptionAdvocacy.body}
              <span className="block mt-3 italic text-cat-tangerine">{t.adoptionAdvocacy.quote}</span>
            </p>
          </div>

          {featuredCats.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {featuredCats.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() => onNavigate('adopt')}
                  className="adoption-preview-card bg-white rounded-2xl border-4 border-cat-black overflow-hidden shadow-[5px_5px_0px_0px_#1a1a1a] hover:-translate-y-1 transition-all cursor-pointer group"
                >
                  <div className="relative h-40 md:h-48 overflow-hidden border-b-4 border-cat-black bg-cat-pale-blue">
                    <img
                      src={withBase(cat.image)}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2.5 right-2.5 bg-cat-red text-white text-xs font-black px-2.5 py-0.5 rounded-full border-2 border-cat-black">
                      {calculateAge(cat.dateOfBirth, cat.age)}
                    </span>
                  </div>
                  <div className="p-3.5">
                    <h4 className="font-black text-lg text-cat-black">{cat.name}</h4>
                    <p className="text-xs font-bold text-gray-500 uppercase">{cat.breed} · {cat.gender}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className="bg-white text-cat-black text-lg md:text-xl font-black py-4 px-10 rounded-full border-4 border-cat-black hover:bg-cat-black hover:text-white transition-all shadow-[6px_6px_0px_0px_#1a1a1a] inline-flex items-center gap-3"
            >
              <Heart className="fill-current text-cat-red" />
              <span>{t.adoptionAdvocacy.cta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faq" className="py-20 px-4 bg-cat-pale-blue border-t-4 border-cat-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-5xl font-black mb-3 uppercase">{t.faq.title}</h3>
            <p className="text-lg md:text-xl text-gray-600 font-medium">{t.faq.subtitle}</p>
          </div>

          <div className="space-y-4">
            {t.faq.items.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faq-item rounded-2xl border-4 border-cat-black overflow-hidden transition-all ${
                    isOpen ? 'bg-cat-cream shadow-[5px_5px_0px_0px_#1a1a1a]' : 'bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 md:p-6 flex justify-between items-center text-left hover:bg-black/5 transition-colors"
                  >
                    <h4 className="font-black text-base md:text-lg pr-4">{faq.question}</h4>
                    <ChevronDown
                      className={`shrink-0 w-6 h-6 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 md:px-6 pb-5 pt-1 border-t-2 border-cat-black/10">
                      <p className="text-gray-700 font-medium text-sm md:text-base">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-cat-black text-white font-black uppercase text-sm px-7 py-3.5 rounded-full hover:bg-cat-yellow hover:text-cat-black border-2 border-cat-black transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]"
            >
              <MessageCircle size={18} />
              <span>{t.faq.askBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* --- FEATURE #1: PENANG LOCATION & DIRECTIONS CARD --- */}
      <section id="location" className="py-16 md:py-20 px-4 bg-cat-cream border-t-4 border-cat-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-block bg-cat-blue text-cat-black px-5 py-1.5 rounded-full border-2 border-cat-black font-black uppercase text-xs tracking-widest mb-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
              {t.location.badge}
            </div>
            <h3 className="text-3xl md:text-5xl font-black uppercase mb-2">{t.location.title}</h3>
            <p className="text-gray-700 font-medium text-base md:text-lg">{t.location.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Address, Hours & One-Tap Buttons */}
            <div className="location-card lg:col-span-5 bg-white border-4 border-cat-black rounded-3xl p-6 md:p-8 shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                    <MapPin size={14} className="text-cat-red" />
                    {t.location.addressLabel}
                  </span>
                  <p className="text-lg font-black text-cat-black leading-snug">{PENANG_ADDRESS}</p>
                </div>

                <div className="bg-cat-pale-blue border-2 border-cat-black rounded-2xl p-4 space-y-1.5">
                  <span className="text-xs font-black uppercase tracking-wider text-cat-black flex items-center gap-1.5">
                    <Clock size={14} className="text-cat-tangerine" />
                    {t.location.hoursLabel}
                  </span>
                  <p className="text-sm font-bold text-cat-black">
                    {t.hero.checkInLabel}: {CHECK_IN_WINDOW}
                  </p>
                  <p className="text-sm font-bold text-cat-black">
                    {t.hero.checkOutLabel}: {CHECK_OUT_WINDOW}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-cat-black text-white font-black uppercase text-sm py-3.5 px-5 rounded-xl border-2 border-cat-black hover:bg-cat-yellow hover:text-cat-black transition-colors flex items-center justify-center gap-2"
                >
                  <MapPin size={17} />
                  <span>{t.location.googleMaps}</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={WAZE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cat-blue text-cat-black font-black uppercase text-xs sm:text-sm py-3 px-3 rounded-xl border-2 border-cat-black hover:bg-cat-yellow transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Navigation size={15} />
                    <span>{t.location.waze}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className={`font-black uppercase text-xs sm:text-sm py-3 px-3 rounded-xl border-2 border-cat-black transition-colors flex items-center justify-center gap-1.5 ${
                      addressCopied
                        ? 'bg-cat-green text-cat-black'
                        : 'bg-white text-cat-black hover:bg-cat-cream'
                    }`}
                  >
                    {addressCopied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{addressCopied ? t.location.copied : t.location.copyAddress}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="location-card lg:col-span-7 bg-white border-4 border-cat-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#1a1a1a] min-h-[300px]">
              <iframe
                title="Cats & Cozy Penang Map"
                src={GOOGLE_MAPS_EMBED}
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />

      {/* Contact Modal */}
      {isContactOpen && (
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
          <div
            className="fixed inset-0 z-backdrop bg-black/50 backdrop-blur-sm"
            onClick={() => setIsContactOpen(false)}
          />
          <div className="relative z-modal bg-white rounded-3xl border-4 border-cat-black p-5 md:p-6 w-full max-w-lg shadow-[8px_8px_0px_0px_#1a1a1a]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black uppercase">{t.contactModal.title}</h3>
              <button type="button" onClick={() => setIsContactOpen(false)} aria-label="Close">
                <X className="w-8 h-8" />
              </button>
            </div>

            {isContactSubmitted ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-cat-green/40 border-2 border-cat-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <PawPrint className="w-10 h-10 text-cat-black" />
                </div>
                <h4 className="text-2xl font-black mb-2">{t.contactModal.sentTitle}</h4>
                <p className="text-gray-600">{t.contactModal.sentBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setIsContactOpen(false);
                    setIsContactSubmitted(false);
                  }}
                  className="mt-6 text-cat-sky font-bold hover:underline"
                >
                  {t.contactModal.close}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const name = fd.get('name') as string;
                  const email = fd.get('email') as string;
                  const message = fd.get('message') as string;
                  const text = `Hi, I'm ${name} (${email}). ${message}`;
                  window.open(
                    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
                    '_blank',
                    'noopener,noreferrer'
                  );
                  setIsContactSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-bold mb-1">{t.contactModal.nameLabel}</label>
                  <input
                    name="name"
                    required
                    type="text"
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 md:p-3 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{t.contactModal.emailLabel}</label>
                  <input
                    name="email"
                    required
                    type="email"
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 md:p-3 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder="hello@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{t.contactModal.messageLabel}</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 md:p-3 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder={t.contactModal.messagePlaceholder}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-cat-black text-white font-black py-4 rounded-xl hover:bg-cat-yellow hover:text-cat-black transition-colors border-2 border-cat-black"
                >
                  {t.contactModal.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Hero;
