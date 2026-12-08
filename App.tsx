import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Loader from './components/Loader';
import Hero from './components/Hero';
import Community from './components/Community';
import Adoption from './components/Adoption';
import Boarding from './components/Boarding';
import Grooming from './components/Grooming';
import About from './components/About';
import Admin, { AdminSaveStatus } from './components/Admin';
import PrivacyPolicy from './components/PrivacyPolicy';
import FixedBottomNav from './components/FixedBottomNav';
import SEO from './components/SEO';
import { ViewState, Cat, Testimonial, GalleryItem, RoomType } from './types';
import {
  CATS as INITIAL_CATS,
  ROOM_TYPES as INITIAL_ROOMS,
  TESTIMONIALS as INITIAL_TESTIMONIALS,
  ABOUT_GALLERY as INITIAL_ABOUT_GALLERY,
  FACILITY_GALLERY as INITIAL_FACILITY_GALLERY,
  SERVICES as INITIAL_SERVICES,
} from './constants';
import { SEO_CONFIG, generateBoardingServiceSchema } from './seo';
import { initGitHubStorage } from './utils/githubStorage';
import { loadAllData, saveData, flushPendingSaves } from './utils/dataManager';
import {
  loadAllSupabaseData,
  saveSupabaseData,
  isSupabaseConfigured,
  SaveResult,
} from './utils/supabaseDataManager';
import { TableName } from './utils/supabase';
import { LanguageProvider } from './utils/LanguageContext';

const LOADER_IMAGE_URLS = [
  '/images/cozybackgroundhero.png',
  '/images/mobilehero.png',
  '/images/logoblack.png',
];

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoading, setIsLoading] = useState(() => !location.pathname.endsWith('/admin'));
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [cats, setCats] = useState<Cat[]>(INITIAL_CATS);
  const [rooms, setRooms] = useState<RoomType[]>(INITIAL_ROOMS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [aboutGallery, setAboutGallery] = useState<GalleryItem[]>(INITIAL_ABOUT_GALLERY);
  const [useSupabase, setUseSupabase] = useState(false);
  const [saveStatus, setSaveStatus] = useState<AdminSaveStatus>({ state: 'idle' });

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
          rooms: INITIAL_ROOMS,
          testimonials: INITIAL_TESTIMONIALS,
          about_gallery: INITIAL_ABOUT_GALLERY,
        });

        setCats(data.cats);
        setRooms(data.rooms);
        setTestimonials(data.testimonials);
        setAboutGallery(data.about_gallery);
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
        setAboutGallery(data.aboutGallery);

        const localRooms = localStorage.getItem('rooms');
        if (localRooms) {
          try {
            const parsed = JSON.parse(localRooms);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setRooms(parsed);
            }
          } catch {
            // keep fallback rooms
          }
        }
      }

      setIsDataLoaded(true);
    };

    initializeData();
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => flushPendingSaves();
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const persistSlice = async <T,>(
    tableName: TableName,
    nextData: T,
    fallbackSave: () => Promise<void>,
    label: string
  ) => {
    setSaveStatus({ state: 'saving', message: `Saving ${label}...` });

    if (useSupabase) {
      const result: SaveResult = await saveSupabaseData(tableName, nextData as any);
      if (result.ok) {
        setSaveStatus({ state: 'saved', message: `${label} saved to Supabase` });
      } else {
        setSaveStatus({
          state: 'error',
          message: `Failed to save ${label} to Supabase: ${result.error || 'Unknown error'}`,
        });
      }
      return;
    }

    try {
      await fallbackSave();
      setSaveStatus({ state: 'saved', message: `${label} saved locally` });
    } catch (error: any) {
      setSaveStatus({
        state: 'error',
        message: error?.message || `Failed to save ${label}`,
      });
    }
  };

  const handleUpdateCats = async (nextCats: Cat[]) => {
    setCats(nextCats);
    await persistSlice('cats', nextCats, async () => {
      await saveData('cats', nextCats);
    }, 'Adoption cats');
  };

  const handleUpdateRooms = async (nextRooms: RoomType[]) => {
    setRooms(nextRooms);
    await persistSlice('rooms', nextRooms, async () => {
      localStorage.setItem('rooms', JSON.stringify(nextRooms));
    }, 'Boarding rooms');
  };

  const handleUpdateTestimonials = async (nextTestimonials: Testimonial[]) => {
    setTestimonials(nextTestimonials);
    await persistSlice('testimonials', nextTestimonials, async () => {
      await saveData('testimonials', nextTestimonials);
    }, 'Testimonials');
  };

  const handleUpdateAboutGallery = async (nextGallery: GalleryItem[]) => {
    setAboutGallery(nextGallery);
    await persistSlice('about_gallery', nextGallery, async () => {
      await saveData('aboutGallery', nextGallery);
    }, 'About Us gallery');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cat-pale-blue text-cat-black font-sans">
        <Loader
          onComplete={handleLoadingComplete}
          imageUrls={LOADER_IMAGE_URLS}
          dataLoaded={isDataLoaded}
        />
      </div>
    );
  }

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
                  rooms={rooms}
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
                  structuredData={generateBoardingServiceSchema(rooms)}
                />
                <Boarding onBack={() => navigateTo('home')} onNavigate={navigateTo} rooms={rooms} />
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
                onUpdateCats={handleUpdateCats}
                rooms={rooms}
                onUpdateRooms={handleUpdateRooms}
                testimonials={testimonials}
                onUpdateTestimonials={handleUpdateTestimonials}
                aboutGallery={aboutGallery}
                onUpdateAboutGallery={handleUpdateAboutGallery}
                saveStatus={saveStatus}
                onClearSaveStatus={() => setSaveStatus({ state: 'idle' })}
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
