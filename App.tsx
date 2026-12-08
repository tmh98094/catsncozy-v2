import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Hero from './components/Hero';
import Community from './components/Community';
import Adoption from './components/Adoption';
import Boarding from './components/Boarding';
import Grooming from './components/Grooming';
import About from './components/About';
import Admin from './components/Admin';
import PrivacyPolicy from './components/PrivacyPolicy';
import FixedBottomNav from './components/FixedBottomNav';
import SEO from './components/SEO';
import { ViewState, Cat, Testimonial, Service, GalleryItem } from './types';
import {
  CATS as INITIAL_CATS,
  TESTIMONIALS as INITIAL_TESTIMONIALS,
  SERVICES as INITIAL_SERVICES,
  ABOUT_GALLERY as INITIAL_ABOUT_GALLERY,
  FACILITY_GALLERY as INITIAL_FACILITY_GALLERY,
} from './constants';
import { SEO_CONFIG, generateBoardingServiceSchema } from './seo';
import { initGitHubStorage } from './utils/githubStorage';
import { loadAllData, saveData, flushPendingSaves } from './utils/dataManager';
import { loadAllSupabaseData, saveSupabaseData, isSupabaseConfigured } from './utils/supabaseDataManager';
import { LanguageProvider } from './utils/LanguageContext';

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  const [cats, setCats] = useState<Cat[]>(INITIAL_CATS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [aboutGallery, setAboutGallery] = useState<GalleryItem[]>(INITIAL_ABOUT_GALLERY);
  const [facilityGallery, setFacilityGallery] = useState<GalleryItem[]>(INITIAL_FACILITY_GALLERY);
  const [useSupabase, setUseSupabase] = useState(false);
  const hasUserMutatedRef = useRef(false);

  const markMutated = <T,>(
    setter: React.Dispatch<React.SetStateAction<T>>
  ): React.Dispatch<React.SetStateAction<T>> => {
    return (value) => {
      hasUserMutatedRef.current = true;
      setter(value);
    };
  };

  const getCurrentView = (): ViewState => {
    const path = location.pathname;
    if (path === '/boarding') return 'board';
    if (path === '/grooming') return 'grooming';
    if (path === '/adoption') return 'adopt';
    if (path === '/about') return 'about';
    if (path === '/community') return 'community';
    if (path === '/admin') return 'admin';
    if (path === '/privacy') return 'privacy';
    return 'home';
  };

  const navigateTo = (view: ViewState) => {
    const routes: Record<ViewState, string> = {
      loading: '/',
      home: '/',
      board: '/boarding',
      grooming: '/grooming',
      adopt: '/adoption',
      about: '/about',
      community: '/community',
      admin: '/admin',
      privacy: '/privacy',
      services: '/boarding',
    };
    navigate(routes[view] || '/');
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const GITHUB_CONFIG = {
      owner: (import.meta as any).env.VITE_GITHUB_OWNER || 'tmh98094',
      repo: (import.meta as any).env.VITE_GITHUB_REPO || 'catsncozy',
      token: (import.meta as any).env.VITE_GITHUB_TOKEN || '',
      branch: (import.meta as any).env.VITE_GITHUB_BRANCH || 'main',
    };

    const initializeData = async () => {
      const supabaseReady = await isSupabaseConfigured();
      setUseSupabase(supabaseReady);

      if (supabaseReady) {
        const data = await loadAllSupabaseData({
          cats: INITIAL_CATS,
          testimonials: INITIAL_TESTIMONIALS,
          services: INITIAL_SERVICES,
          about_gallery: INITIAL_ABOUT_GALLERY,
          facility_gallery: INITIAL_FACILITY_GALLERY,
        });

        setCats(data.cats);
        setTestimonials(data.testimonials);
        setServices(data.services);
        setAboutGallery(INITIAL_ABOUT_GALLERY);
        setFacilityGallery(data.facility_gallery);
      } else {
        if (GITHUB_CONFIG.token) {
          initGitHubStorage(GITHUB_CONFIG);
        }

        const data = await loadAllData({
          cats: INITIAL_CATS,
          testimonials: INITIAL_TESTIMONIALS,
          services: INITIAL_SERVICES,
          aboutGallery: INITIAL_ABOUT_GALLERY,
          facilityGallery: INITIAL_FACILITY_GALLERY,
        });

        setCats(data.cats);
        setTestimonials(data.testimonials);
        setServices(data.services);
        setAboutGallery(INITIAL_ABOUT_GALLERY);
        setFacilityGallery(data.facilityGallery);
      }

      setIsDataLoaded(true);
    };

    initializeData();
  }, []);

  // Auto-save effects ONLY after explicit Admin mutations
  useEffect(() => {
    if (isDataLoaded && hasUserMutatedRef.current) {
      if (useSupabase) saveSupabaseData('cats', cats);
      else saveData('cats', cats);
    }
  }, [cats, isDataLoaded, useSupabase]);

  useEffect(() => {
    if (isDataLoaded && hasUserMutatedRef.current) {
      if (useSupabase) saveSupabaseData('testimonials', testimonials);
      else saveData('testimonials', testimonials);
    }
  }, [testimonials, isDataLoaded, useSupabase]);

  useEffect(() => {
    if (isDataLoaded && hasUserMutatedRef.current) {
      if (useSupabase) saveSupabaseData('services', services);
      else saveData('services', services);
    }
  }, [services, isDataLoaded, useSupabase]);

  useEffect(() => {
    if (isDataLoaded && hasUserMutatedRef.current) {
      if (useSupabase) saveSupabaseData('about_gallery', aboutGallery);
      else saveData('aboutGallery', aboutGallery);
    }
  }, [aboutGallery, isDataLoaded, useSupabase]);

  useEffect(() => {
    if (isDataLoaded && hasUserMutatedRef.current) {
      if (useSupabase) saveSupabaseData('facility_gallery', facilityGallery);
      else saveData('facilityGallery', facilityGallery);
    }
  }, [facilityGallery, isDataLoaded, useSupabase]);

  useEffect(() => {
    const handleBeforeUnload = () => flushPendingSaves();
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-cat-pale-blue text-cat-black font-sans selection:bg-cat-blue selection:text-cat-black">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.home.title}
                description={SEO_CONFIG.pages.home.description}
                path="/"
              />
              <Hero
                onNavigate={navigateTo}
                cats={cats}
                testimonials={testimonials}
                aboutGallery={aboutGallery}
                facilityGallery={facilityGallery}
              />
            </>
          }
        />

        <Route
          path="/boarding"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.boarding.title}
                description={SEO_CONFIG.pages.boarding.description}
                path="/boarding"
                structuredData={generateBoardingServiceSchema()}
              />
              <Boarding onBack={() => navigateTo('home')} onNavigate={navigateTo} services={services} />
            </>
          }
        />

        <Route
          path="/grooming"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.grooming.title}
                description={SEO_CONFIG.pages.grooming.description}
                path="/grooming"
              />
              <Grooming onBack={() => navigateTo('home')} onNavigate={navigateTo} />
            </>
          }
        />

        <Route
          path="/adoption"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.adoption.title}
                description={SEO_CONFIG.pages.adoption.description}
                path="/adoption"
              />
              <Adoption onBack={() => navigateTo('home')} onNavigate={navigateTo} cats={cats} />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.about.title}
                description={SEO_CONFIG.pages.about.description}
                path="/about"
              />
              <About onBack={() => navigateTo('home')} onNavigate={navigateTo} gallery={aboutGallery} />
            </>
          }
        />

        <Route
          path="/community"
          element={
            <>
              <SEO
                title={SEO_CONFIG.pages.community.title}
                description={SEO_CONFIG.pages.community.description}
                path="/community"
              />
              <Community onBack={() => navigateTo('home')} onNavigate={navigateTo} />
            </>
          }
        />

        <Route
          path="/privacy"
          element={
            <>
              <SEO
                title="Privacy Policy | Cats & Cozy"
                description="We value your privacy. Learn how Cats & Cozy collects and protects your data."
                path="/privacy"
              />
              <PrivacyPolicy onBack={() => navigateTo('home')} onNavigate={navigateTo} />
            </>
          }
        />

        <Route
          path="/admin"
          element={
            <Admin
              onBack={() => navigateTo('home')}
              cats={cats}
              setCats={markMutated(setCats)}
              testimonials={testimonials}
              setTestimonials={markMutated(setTestimonials)}
              services={services}
              setServices={markMutated(setServices)}
              aboutGallery={aboutGallery}
              setAboutGallery={markMutated(setAboutGallery)}
              facilityGallery={facilityGallery}
              setFacilityGallery={markMutated(setFacilityGallery)}
            />
          }
        />
      </Routes>

      <FixedBottomNav currentView={getCurrentView()} onNavigate={navigateTo} />
    </div>
    </LanguageProvider>
  );
};

export default App;
