import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  FileText,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Search,
  Share2,
} from 'lucide-react';
import { AdoptionFormData, Cat, ViewState } from '../types';
import { Modal } from './Modal';
import { calculateAge } from '../utils/ageCalculator';
import Navbar from './Navbar';
import Footer from './Footer';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface AdoptionProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
  cats: Cat[];
}

const TERMS = [
  {
    title: '1. Eligibility & Approval',
    items: [
      '1.1 Adoption is open to individuals aged 21 years and above.',
      '1.2 All adoption enquiries are subject to assessment and approval.',
      '1.3 Submission of an enquiry does not guarantee adoption or availability.',
    ],
  },
  {
    title: '2. Adoption Process',
    items: [
      '2.1 All adoptions are subject to a screening and matching process.',
      '2.2 We reserve the right to decline, pause, or discontinue an adoption at any stage if we believe the placement is not in the cat’s best interest.',
      '2.3 Availability of cats may change without notice.',
    ],
  },
  {
    title: '3. Adoption Agreement',
    items: [
      '3.1 Approved adopters are required to review and sign a legally binding Adoption Agreement before adoption is finalised.',
      '3.2 The Adoption Agreement outlines adopter responsibilities, welfare obligations, and conditions relating to rehoming or return.',
      '3.3 Adoption will not proceed unless the agreement is fully executed.',
    ],
  },
  {
    title: '4. Health & Disclosure',
    items: [
      '4.1 Health and background information will be disclosed to the best of our knowledge at the time of adoption.',
      '4.2 We do not guarantee future health, temperament, or behaviour, as these may change with environment and care.',
    ],
  },
  {
    title: '5. Adopter Responsibilities',
    items: [
      '5.1 Adoption is a lifelong commitment.',
      '5.2 Adopters agree to provide appropriate veterinary care, nutrition, housing, and emotional support.',
      '5.3 Cats must not be abandoned, resold, or transferred without prior communication and consent.',
    ],
  },
  {
    title: '6. Returns & Rehoming',
    items: [
      '6.1 If an adoption does not work out, adopters must notify us or the relevant rescue/foster partner immediately.',
      '6.2 Cats must not be surrendered to shelters, third parties, or abandoned under any circumstances.',
    ],
  },
  {
    title: '7. Liability',
    items: [
      '7.1 Upon completion of adoption and execution of the Adoption Agreement, responsibility for the cat transfers fully to the adopter.',
      '7.2 We are not liable for post-adoption medical, behavioural, or adjustment issues.',
    ],
  },
  {
    title: '8. Amendments',
    items: ['8.1 We reserve the right to amend these Adoption Terms & Conditions at any time.'],
  },
];

const Adoption: React.FC<AdoptionProps> = ({ onNavigate, cats }) => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.adopt-header', {
        y: -24,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.cat-card', {
        y: 32,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        delay: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [genderFilter, setGenderFilter] = useState<'All' | 'Female' | 'Male'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const [selectedCat, setSelectedCat] = useState<Cat | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lightbox gallery modal state
  const [selectedCatForGallery, setSelectedCatForGallery] = useState<Cat | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryImageIndex, setGalleryImageIndex] = useState(0);

  // Share popover / copied state
  const [shareMenuCatId, setShareMenuCatId] = useState<number | null>(null);
  const [copiedCatId, setCopiedCatId] = useState<number | null>(null);

  const [formData, setFormData] = useState<AdoptionFormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Deep-link ?cat=<id> support
  useEffect(() => {
    const catParam = searchParams.get('cat');
    if (!catParam || cats.length === 0) return;
    const match = cats.find((c) => String(c.id) === catParam);
    if (match) {
      const albumImages =
        match.images && match.images.length > 0 ? match.images : match.image ? [match.image] : [];
      setSelectedCatForGallery({ ...match, images: albumImages });
      setGalleryImageIndex(0);
      setIsGalleryOpen(true);
    }
  }, [searchParams, cats]);

  // Keyboard navigation inside Lightbox modal
  useEffect(() => {
    if (!isGalleryOpen || !selectedCatForGallery?.images?.length) return;
    const total = selectedCatForGallery.images.length;
    if (total <= 1) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setGalleryImageIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
      } else if (e.key === 'ArrowRight') {
        setGalleryImageIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isGalleryOpen, selectedCatForGallery]);

  const filteredCats = useMemo(() => {
    return cats.filter((cat) => {
      const matchesGender = genderFilter === 'All' || cat.gender === genderFilter;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesGender;
      const hay = [cat.name, cat.breed, ...(cat.personality || [])].join(' ').toLowerCase();
      return matchesGender && hay.includes(q);
    });
  }, [cats, genderFilter, searchQuery]);

  const openGalleryForCat = (cat: Cat) => {
    const albumImages =
      cat.images && cat.images.length > 0 ? cat.images : cat.image ? [cat.image] : [];
    if (albumImages.length === 0) return;
    setSelectedCatForGallery({ ...cat, images: albumImages });
    setGalleryImageIndex(0);
    setIsGalleryOpen(true);
  };

  const handleAdoptClick = (cat: Cat) => {
    setIsGalleryOpen(false);
    setSelectedCat(cat);
    setIsModalOpen(true);
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const getShareUrl = (cat: Cat) => `${window.location.origin}${(import.meta as any).env?.BASE_URL || '/'}adoption?cat=${cat.id}`;

  const handleShareWhatsApp = (cat: Cat) => {
    const url = getShareUrl(cat);
    const text = `Meet ${cat.name} (${cat.breed}, ${calculateAge(cat.dateOfBirth, cat.age)}) looking for a forever home at Cats & Cozy Penang! 🐾\n${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setShareMenuCatId(null);
  };

  const handleCopyShareLink = async (cat: Cat) => {
    const url = getShareUrl(cat);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedCatId(cat.id);
    setTimeout(() => {
      setCopiedCatId((prev) => (prev === cat.id ? null : prev));
    }, 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*🐈 ADOPTION INQUIRY: ${selectedCat?.name}*\n\n` +
      `Hi, I am interested in adopting ${selectedCat?.name}!\n\n` +
      `*My Details:*\n` +
      `👤 Name: ${formData.name}\n` +
      `📧 Email: ${formData.email}\n` +
      `📱 Phone: ${formData.phone}\n\n` +
      `*Message:*\n${formData.message}\n\n` +
      `---------------------------\n` +
      `*Cat Info:*\n` +
      `Breed: ${selectedCat?.breed}\n` +
      `Age: ${selectedCat ? calculateAge(selectedCat.dateOfBirth, selectedCat.age) : ''}\n`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setIsSubmitted(true);
  };

  const galleryImages = selectedCatForGallery?.images || [];

  return (
    <div ref={containerRef} className="min-h-screen bg-cat-yellow w-full overflow-x-clip">
      <Navbar currentView="adopt" onNavigate={onNavigate} />

      {/* Header */}
      <div className="adopt-header pt-28 md:pt-32 pb-6 px-4 text-center">
        <div className="inline-block bg-white text-cat-red px-5 py-1.5 rounded-full border-2 border-cat-black font-black uppercase text-xs tracking-widest mb-4 shadow-[4px_4px_0px_0px_#1a1a1a]">
          {t.adoptionPage.badge}
        </div>
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-cat-black">
          {t.adoptionPage.title}
        </h1>
      </div>

      {/* Marquee Banner */}
      <div className="bg-cat-orange py-3 overflow-hidden border-y-4 border-cat-black transform -rotate-1 mt-2 mb-10">
        <div className="whitespace-nowrap animate-marquee flex gap-8">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-xl font-black text-white uppercase flex items-center gap-4">
              {t.adoptionPage.marquee} <Heart className="fill-current w-5 h-5" />
            </span>
          ))}
        </div>
      </div>

      {/* Adoption Description Card */}
      <div className="max-w-4xl mx-auto px-4 mb-10">
        <div className="bg-white rounded-3xl border-4 border-cat-black p-6 md:p-10 shadow-[8px_8px_0px_0px_#1a1a1a] space-y-4">
          <h2 className="text-2xl md:text-3xl font-black uppercase text-cat-black">
            {t.adoptionPage.philosophyTitle}
          </h2>
          <p className="text-gray-700 font-medium leading-relaxed text-base md:text-lg">
            {t.adoptionPage.philosophyBody}
          </p>
          <div className="bg-cat-cream p-4 rounded-2xl border-2 border-cat-black">
            <p className="italic font-black text-cat-black text-center md:text-left">
              {t.adoptionPage.philosophyQuote}
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="max-w-7xl mx-auto px-4 mb-10">
        <div className="bg-white border-4 border-cat-black rounded-2xl p-4 shadow-[6px_6px_0px_0px_#1a1a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Female', 'Male'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenderFilter(g)}
                className={`px-4 py-2 rounded-full font-black uppercase text-xs border-2 border-cat-black transition-all ${
                  genderFilter === g
                    ? 'bg-cat-black text-white'
                    : 'bg-cat-pale-blue text-cat-black hover:bg-cat-yellow'
                }`}
              >
                {g === 'All'
                  ? `${t.adoptionPage.all} (${cats.length})`
                  : g === 'Female'
                  ? t.adoptionPage.female
                  : t.adoptionPage.male}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.adoptionPage.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 text-sm font-bold rounded-full border-2 border-cat-black bg-cat-pale-blue/50 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Cat Grid */}
      {filteredCats.length > 0 ? (
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredCats.map((cat) => {
            const albumImages =
              cat.images && cat.images.length > 0 ? cat.images : cat.image ? [cat.image] : [];
            const isShareOpen = shareMenuCatId === cat.id;
            const isCopied = copiedCatId === cat.id;

            return (
              <div
                key={cat.id}
                className="cat-card group bg-white border-4 border-cat-black rounded-3xl overflow-hidden shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-[12px_12px_0px_0px_#1a1a1a] transition-all duration-300 hover:-translate-y-2 flex flex-col"
              >
                {/* Big Clickable Photo */}
                <div
                  className={`relative h-72 overflow-hidden border-b-4 border-cat-black bg-gray-100 ${
                    albumImages.length > 0 ? 'cursor-pointer' : ''
                  }`}
                  onClick={() => openGalleryForCat(cat)}
                >
                  <img
                    src={withBase(cat.image)}
                    alt={cat.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  {albumImages.length > 0 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openGalleryForCat(cat);
                      }}
                      className="absolute top-4 left-4 bg-white/95 p-2 rounded-full border-2 border-cat-black hover:bg-cat-black hover:text-white transition-colors shadow-md"
                      title="View Gallery"
                      aria-label={`View ${cat.name}'s photo album`}
                    >
                      <ImageIcon size={18} />
                    </button>
                  )}
                  <div className="absolute top-4 right-4 bg-cat-red text-white px-3 py-1 rounded-full font-bold text-sm border-2 border-cat-black rotate-3 shadow-md">
                    {calculateAge(cat.dateOfBirth, cat.age)}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-white/95 text-cat-black px-3 py-1 rounded-full font-bold text-xs border-2 border-cat-black">
                    {cat.gender}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      <h3 className="text-3xl font-black mb-1">{cat.name}</h3>
                      <p className="text-gray-500 font-bold uppercase text-sm">{cat.breed}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {(cat.personality || []).map((trait, idx) => (
                        <span
                          key={idx}
                          className="bg-cat-yellow/35 px-3 py-1 rounded-lg text-xs font-bold border border-cat-black/15 uppercase tracking-wide"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleAdoptClick(cat)}
                        className="flex-1 bg-cat-black text-white font-black py-3 rounded-xl text-base md:text-lg hover:bg-cat-orange hover:text-cat-black transition-colors border-2 border-cat-black shadow-md"
                      >
                        {t.adoptionPage.adoptMe}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShareMenuCatId(isShareOpen ? null : cat.id)}
                        aria-label={`Share ${cat.name}`}
                        aria-expanded={isShareOpen}
                        className={`px-3.5 py-3 rounded-xl border-2 border-cat-black font-bold transition-colors flex items-center justify-center gap-1.5 ${
                          isShareOpen
                            ? 'bg-cat-yellow text-cat-black'
                            : 'bg-cat-pale-blue text-cat-black hover:bg-cat-yellow'
                        }`}
                      >
                        <Share2 size={18} />
                        <span className="text-xs font-black uppercase">{t.adoptionPage.share}</span>
                      </button>
                    </div>

                    {/* Inline Share Actions */}
                    {isShareOpen && (
                      <div className="grid grid-cols-2 gap-2 bg-cat-cream p-2.5 rounded-xl border-2 border-cat-black">
                        <button
                          type="button"
                          onClick={() => handleShareWhatsApp(cat)}
                          className="bg-green-500 text-white text-xs font-black uppercase py-2 px-2.5 rounded-lg border-2 border-cat-black hover:bg-green-600 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle size={14} />
                          <span>{t.adoptionPage.shareWhatsapp}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyShareLink(cat)}
                          className={`text-xs font-black uppercase py-2 px-2.5 rounded-lg border-2 border-cat-black transition-colors flex items-center justify-center gap-1.5 ${
                            isCopied
                              ? 'bg-cat-green text-cat-black'
                              : 'bg-white text-cat-black hover:bg-cat-yellow'
                          }`}
                        >
                          {isCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>{isCopied ? t.adoptionPage.linkCopied : t.adoptionPage.copyLink}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto px-4 mb-16">
          <div className="bg-white border-4 border-cat-black rounded-3xl p-8 text-center shadow-[8px_8px_0px_0px_#1a1a1a] space-y-4">
            <Heart className="w-12 h-12 text-cat-red mx-auto" />
            <h3 className="text-2xl font-black uppercase">{t.adoptionPage.noMatchTitle}</h3>
            <p className="text-gray-600 font-medium">{t.adoptionPage.noMatchBody}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {(genderFilter !== 'All' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setGenderFilter('All');
                    setSearchQuery('');
                  }}
                  className="bg-cat-pale-blue text-cat-black font-black uppercase px-6 py-3 rounded-xl border-2 border-cat-black"
                >
                  {t.adoptionPage.clearFilters}
                </button>
              )}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi! I would like to enquire about cats available for adoption.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-cat-orange text-white font-black uppercase px-8 py-3 rounded-xl border-2 border-cat-black"
              >
                {t.adoptionPage.enquireWhatsapp}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Collapsible Adoption Terms & Conditions */}
      <div className="max-w-3xl mx-auto px-4 mb-12">
        <button
          type="button"
          onClick={() => setIsTermsOpen(!isTermsOpen)}
          className={`w-full flex items-center justify-between cursor-pointer p-6 rounded-2xl border-4 transition-all ${
            isTermsOpen
              ? 'bg-cat-black text-white border-cat-black'
              : 'bg-white text-cat-black border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]'
          }`}
        >
          <div className="flex items-center gap-4">
            <FileText className={`w-8 h-8 ${isTermsOpen ? 'text-cat-yellow' : 'text-cat-black'}`} />
            <h2 className="text-xl md:text-2xl font-black uppercase text-left">
              {t.adoptionPage.termsTitle}
            </h2>
          </div>
          {isTermsOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
        </button>

        {isTermsOpen && (
          <div className="pt-6 space-y-6">
            <div className="bg-orange-50 p-6 rounded-3xl border-4 border-orange-200 flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-orange-500 shrink-0 mt-1" />
              <div>
                <p className="font-black text-lg text-orange-800 mb-1 uppercase">
                  {t.adoptionPage.importantNotice}
                </p>
                <p className="text-orange-900 font-medium text-sm">{t.adoptionPage.termsNoticeBody}</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl border-4 border-cat-black p-6 md:p-8 space-y-6">
              {TERMS.map((term) => (
                <div key={term.title}>
                  <h3 className="font-black text-cat-black uppercase mb-2 text-base md:text-lg border-b-2 border-gray-100 pb-1 inline-block">
                    {term.title}
                  </h3>
                  <ul className="space-y-2">
                    {term.items.map((item, i) => (
                      <li key={i} className="text-gray-600 font-medium leading-relaxed pl-4 border-l-4 border-gray-200 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Adoption Inquiry Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`${t.adoptionPage.modalAdoptPrefix} ${selectedCat?.name || ''}`}
      >
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-4 items-center bg-cat-pale-blue p-4 rounded-xl border-2 border-cat-black/15">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-cat-black shrink-0">
                <img src={withBase(selectedCat?.image)} alt={selectedCat?.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-bold text-lg">
                  {t.adoptionPage.inquiringPrefix} {selectedCat?.name}
                </p>
                <p className="text-sm text-gray-600">
                  {t.adoptionPage.greatChoicePrefix} {selectedCat?.name} —{' '}
                  {(selectedCat?.personality || []).join(', ')}.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase mb-1">{t.rooms.yourName}</label>
              <input
                required
                type="text"
                className="w-full p-3 rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold uppercase mb-1">{t.contactModal.emailLabel}</label>
                <input
                  required
                  type="email"
                  className="w-full p-3 rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase mb-1">Phone</label>
                <input
                  required
                  type="tel"
                  className="w-full p-3 rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                  placeholder="+60..."
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold uppercase mb-1">{t.adoptionPage.whyAdopt}</label>
              <textarea
                required
                className="w-full p-3 rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium h-28 resize-none"
                placeholder={t.adoptionPage.whyAdoptPlaceholder}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-cat-red text-white font-black py-4 rounded-xl text-lg hover:bg-cat-orange hover:text-cat-black transition-colors border-2 border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]"
            >
              {t.adoptionPage.submitWhatsapp}
            </button>
          </form>
        ) : (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-cat-green/40 border-2 border-cat-black rounded-full flex items-center justify-center mx-auto mb-5">
              <Check className="w-10 h-10 text-cat-black" />
            </div>
            <h4 className="text-3xl font-black mb-2">{t.adoptionPage.redirectingTitle}</h4>
            <p className="text-gray-600 mb-6">
              {t.adoptionPage.redirectingBodyPrefix} {selectedCat?.name}.
            </p>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="bg-cat-black text-white px-8 py-3 rounded-xl font-bold"
            >
              {t.adoptionPage.backBrowsing}
            </button>
          </div>
        )}
      </Modal>

      {/* Upgraded Lightbox Album Modal with Prev/Next Arrows, Thumbnails & Share/Adopt Actions */}
      <Modal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        title={`${selectedCatForGallery?.name || ''}${t.adoptionPage.albumSuffix}`}
      >
        {selectedCatForGallery && (
          <div className="space-y-4">
            <div className="relative w-full bg-black/5 rounded-2xl overflow-hidden flex items-center justify-center min-h-[260px] max-h-[55vh] border-2 border-cat-black/15">
              <img
                src={withBase(galleryImages[galleryImageIndex] || selectedCatForGallery.image)}
                alt={`${selectedCatForGallery.name} photo ${galleryImageIndex + 1}`}
                className="w-full h-full object-contain max-h-[55vh]"
              />

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setGalleryImageIndex((prev) =>
                        prev > 0 ? prev - 1 : galleryImages.length - 1
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-cat-yellow rounded-full border-2 border-cat-black transition-colors"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setGalleryImageIndex((prev) =>
                        prev < galleryImages.length - 1 ? prev + 1 : 0
                      )
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/90 hover:bg-cat-yellow rounded-full border-2 border-cat-black transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-cat-black/85 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    {galleryImageIndex + 1} / {galleryImages.length}
                  </span>
                </>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setGalleryImageIndex(idx)}
                    className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      idx === galleryImageIndex
                        ? 'border-cat-red ring-2 ring-cat-red'
                        : 'border-gray-200 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={withBase(img)} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick Cat Info + Adopt & Share inside Lightbox */}
            <div className="bg-cat-pale-blue/60 border-2 border-cat-black/15 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h4 className="font-black text-xl text-cat-black">{selectedCatForGallery.name}</h4>
                  <p className="text-xs font-bold text-gray-600 uppercase">
                    {selectedCatForGallery.breed} · {selectedCatForGallery.gender} ·{' '}
                    {calculateAge(selectedCatForGallery.dateOfBirth, selectedCatForGallery.age)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleAdoptClick(selectedCatForGallery)}
                  className="flex-1 bg-cat-black text-white font-black uppercase text-sm py-3 px-4 rounded-xl hover:bg-cat-orange hover:text-cat-black border-2 border-cat-black transition-colors"
                >
                  {t.adoptionPage.adoptMe}
                </button>
                <button
                  type="button"
                  onClick={() => handleShareWhatsApp(selectedCatForGallery)}
                  className="bg-green-500 text-white font-black uppercase text-xs py-3 px-4 rounded-xl border-2 border-cat-black hover:bg-green-600 transition-colors flex items-center gap-1.5"
                >
                  <MessageCircle size={15} />
                  <span>{t.adoptionPage.shareWhatsapp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyShareLink(selectedCatForGallery)}
                  className={`font-black uppercase text-xs py-3 px-4 rounded-xl border-2 border-cat-black transition-colors flex items-center gap-1.5 ${
                    copiedCatId === selectedCatForGallery.id
                      ? 'bg-cat-green text-cat-black'
                      : 'bg-white text-cat-black hover:bg-cat-yellow'
                  }`}
                >
                  {copiedCatId === selectedCatForGallery.id ? <Check size={15} /> : <Copy size={15} />}
                  <span>
                    {copiedCatId === selectedCatForGallery.id
                      ? t.adoptionPage.linkCopied
                      : t.adoptionPage.copyLink}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Adoption;
