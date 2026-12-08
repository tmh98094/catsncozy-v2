import React, { useEffect, useState } from 'react';
import { Menu, X, PawPrint } from 'lucide-react';
import { ViewState } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { Language } from '../utils/translations';
import { withBase } from '../utils/assetUrl';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onOpenContact?: () => void;
  variant?: 'transparent-top' | 'solid';
}

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'bm', label: 'BM' },
];

const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenContact,
  variant = 'solid',
}) => {
  const { lang, setLang, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);

  useEffect(() => {
    const handleNavScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
    return () => window.removeEventListener('scroll', handleNavScroll);
  }, []);

  const isTransparent = variant === 'transparent-top' && !isScrolled && !isMobileMenuOpen;

  const scrollToHomeSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (currentView === 'home') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const openContact = () => {
    setIsMobileMenuOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else {
      setIsContactSubmitted(false);
      setIsContactOpen(true);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-header px-3 lg:px-4 py-1 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent border-b-4 border-transparent'
            : 'bg-white/95 backdrop-blur-md border-b-4 border-cat-black'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              if (currentView === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              } else {
                onNavigate('home');
              }
            }}
            className="flex items-center gap-2 cursor-pointer focus:outline-none shrink-0"
            aria-label="Cats & Cozy Home"
          >
            <img
              src={withBase('/images/logoblack.png')}
              alt="Cats & Cozy"
              className={`h-14 md:h-16 xl:h-20 w-auto object-contain transition-all duration-300 ${
                isTransparent ? 'invert md:invert-0' : ''
              }`}
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1.5 lg:gap-2.5 xl:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('board')}
              className={`font-black text-xs xl:text-base uppercase px-2.5 xl:px-3 py-1 rounded-full transition-all whitespace-nowrap ${
                currentView === 'board'
                  ? 'bg-cat-blue text-cat-black border-2 border-cat-black shadow-[2px_2px_0px_0px_#1a1a1a]'
                  : 'hover:text-cat-sky'
              }`}
            >
              {t.nav.boarding}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('grooming')}
              className={`font-black text-xs xl:text-base uppercase px-2.5 xl:px-3 py-1 rounded-full transition-all whitespace-nowrap ${
                currentView === 'grooming'
                  ? 'bg-cat-orange text-cat-black border-2 border-cat-black shadow-[2px_2px_0px_0px_#1a1a1a]'
                  : 'hover:text-cat-tangerine'
              }`}
            >
              {t.nav.grooming}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className={`font-black text-xs xl:text-base uppercase px-2.5 xl:px-3 py-1 rounded-full transition-all whitespace-nowrap ${
                currentView === 'adopt'
                  ? 'bg-cat-red text-white border-2 border-cat-black shadow-[2px_2px_0px_0px_#1a1a1a]'
                  : 'hover:text-cat-red'
              }`}
            >
              {t.nav.adoption}
            </button>

            <div className="h-5 w-0.5 bg-gray-300 shrink-0" />

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`text-xs xl:text-sm font-semibold px-2 py-1 rounded-full transition-colors whitespace-nowrap ${
                currentView === 'about'
                  ? 'bg-cat-yellow text-cat-black font-bold border-2 border-cat-black'
                  : 'hover:text-cat-tangerine'
              }`}
            >
              {t.nav.about}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('community')}
              className={`text-xs xl:text-sm font-semibold px-2 py-1 rounded-full transition-colors whitespace-nowrap ${
                currentView === 'community'
                  ? 'bg-cat-yellow text-cat-black font-bold border-2 border-cat-black'
                  : 'hover:text-cat-tangerine'
              }`}
            >
              {t.nav.community}
            </button>
            <button
              type="button"
              onClick={() => scrollToHomeSection('gallery')}
              className="hidden xl:inline-block text-sm font-semibold hover:text-cat-tangerine transition-colors whitespace-nowrap"
            >
              {t.nav.gallery}
            </button>
            <button
              type="button"
              onClick={() => scrollToHomeSection('faq')}
              className="hidden xl:inline-block text-sm font-semibold hover:text-cat-tangerine transition-colors whitespace-nowrap"
            >
              {t.nav.faq}
            </button>

            {/* EN | 中文 | BM Language Switcher */}
            <div
              className="inline-flex items-center bg-cat-pale-blue border-2 border-cat-black rounded-full p-0.5 shrink-0"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-black transition-colors whitespace-nowrap ${
                    lang === opt.code
                      ? 'bg-cat-black text-white'
                      : 'text-cat-black hover:bg-white/80'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openContact}
              className="bg-cat-black text-white px-3.5 xl:px-4 py-1.5 xl:py-2 rounded-full font-bold text-xs xl:text-sm border-2 border-cat-black hover:bg-cat-yellow hover:text-cat-black transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)] whitespace-nowrap shrink-0"
            >
              {t.nav.contactUs}
            </button>
          </div>

          {/* Mobile Controls: Compact Lang Pill + Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <div
              className="inline-flex items-center bg-white/95 border-2 border-cat-black rounded-full p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-black transition-colors ${
                    lang === opt.code ? 'bg-cat-black text-white' : 'text-cat-black'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`p-2 transition-colors duration-300 ${
                isTransparent ? 'text-white' : 'text-cat-black'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b-4 border-cat-black p-4 flex flex-col gap-3 shadow-xl">
            <button
              type="button"
              onClick={() => {
                onNavigate('board');
                setIsMobileMenuOpen(false);
              }}
              className="text-xl font-black text-cat-sky text-left py-1"
            >
              {t.nav.boarding}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('grooming');
                setIsMobileMenuOpen(false);
              }}
              className="text-xl font-black text-cat-tangerine text-left py-1"
            >
              {t.nav.grooming}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('adopt');
                setIsMobileMenuOpen(false);
              }}
              className="text-xl font-black text-cat-red text-left py-1"
            >
              {t.nav.adoption}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('community');
                setIsMobileMenuOpen(false);
              }}
              className="text-xl font-black text-cat-amber text-left py-1"
            >
              {t.nav.community}
            </button>
            <hr className="border-gray-200" />
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  onNavigate('about');
                  setIsMobileMenuOpen(false);
                }}
                className="text-base font-bold"
              >
                {t.nav.about}
              </button>
              <button
                type="button"
                onClick={() => scrollToHomeSection('gallery')}
                className="text-base font-bold"
              >
                {t.nav.gallery}
              </button>
              <button
                type="button"
                onClick={() => scrollToHomeSection('faq')}
                className="text-base font-bold"
              >
                {t.nav.faq}
              </button>
            </div>
            <hr className="border-gray-200" />
            <button
              type="button"
              onClick={openContact}
              className="bg-cat-black text-white p-3 rounded-xl font-black text-center"
            >
              {t.nav.contactUs}
            </button>
          </div>
        )}
      </nav>

      {/* Built-in Contact Modal for Subpages */}
      {!onOpenContact && isContactOpen && (
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4">
          <div
            className="fixed inset-0 z-backdrop bg-black/50 backdrop-blur-sm"
            onClick={() => setIsContactOpen(false)}
          />
          <div className="relative z-modal bg-white rounded-3xl border-4 border-cat-black p-5 md:p-6 w-full max-w-lg shadow-[8px_8px_0px_0px_#1a1a1a]">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-2xl font-black uppercase">{t.contactModal.title}</h3>
              <button type="button" onClick={() => setIsContactOpen(false)} aria-label="Close">
                <X className="w-7 h-7" />
              </button>
            </div>

            {isContactSubmitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-cat-green/40 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-cat-black">
                  <PawPrint className="w-10 h-10 text-cat-black" />
                </div>
                <h4 className="text-2xl font-black mb-2">{t.contactModal.sentTitle}</h4>
                <p className="text-gray-600 mb-4">{t.contactModal.sentBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setIsContactOpen(false);
                    setIsContactSubmitted(false);
                  }}
                  className="bg-cat-black text-white px-6 py-2.5 rounded-xl font-bold"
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
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{t.contactModal.emailLabel}</label>
                  <input
                    name="email"
                    required
                    type="email"
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder="hello@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">{t.contactModal.messageLabel}</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    className="w-full border-2 border-gray-300 rounded-xl p-2.5 text-sm md:text-base focus:outline-none focus:border-cat-black"
                    placeholder={t.contactModal.messagePlaceholder}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-cat-black text-white font-black py-3.5 rounded-xl hover:bg-cat-yellow hover:text-cat-black transition-colors border-2 border-cat-black"
                >
                  {t.contactModal.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
