import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Droplets, Info, Scissors, Sparkles, Wind } from 'lucide-react';
import { ViewState } from '../types';
import Navbar from './Navbar';
import Footer from './Footer';
import { Modal } from './Modal';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface GroomingProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const RITUAL_STYLE = [
  { icon: Wind, color: 'bg-[#c4e9f2]' },
  { icon: Droplets, color: 'bg-[#7fbbdd]' },
  { icon: Sparkles, color: 'bg-[#ffc22f]' },
  { icon: Sparkles, color: 'bg-[#f58b05]' },
];

const Grooming: React.FC<GroomingProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedTierId, setSelectedTierId] = useState('short-adult');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [needsDematting, setNeedsDematting] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', catName: '', date: '' });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.groom-hero-img', {
        scale: 1.15,
        opacity: 0,
        duration: 1.0,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.groom-animate', {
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

  const selectedTier = useMemo(
    () => t.groomingPage.tiers.find((tier) => tier.id === selectedTierId) || t.groomingPage.tiers[2],
    [selectedTierId, t]
  );

  const estimatedTotal = useMemo(() => {
    const addOnSum = selectedAddOns.reduce((sum, id) => {
      const found = t.groomingPage.addOns.find((a) => a.id === id);
      return sum + (found ? found.price : 0);
    }, 0);
    return selectedTier.price + addOnSum;
  }, [selectedTier, selectedAddOns, t]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenAddOns = t.groomingPage.addOns
      .filter((a) => selectedAddOns.includes(a.id))
      .map((a) => `${a.label} (+RM${a.price})`);
    if (needsDematting) chosenAddOns.push('Dematting (RM10-RM50)');

    const text =
      `*🧖‍♀️ GROOMING APPOINTMENT*\n\n` +
      `Hi, I would like to book a grooming session!\n\n` +
      `*Details:*\n` +
      `✂️ Service: ${selectedTier.label} (RM${selectedTier.price})\n` +
      `➕ Add-Ons: ${chosenAddOns.length ? chosenAddOns.join(', ') : 'None'}\n` +
      `💰 Estimated Total: RM${estimatedTotal}${needsDematting ? ' + dematting' : ''}\n` +
      `🐱 Cat Name/Breed: ${formData.catName}\n` +
      `📅 Preferred Date: ${formData.date}\n\n` +
      `*My Info:*\n` +
      `👤 Name: ${formData.name}\n\n` +
      `---------------------------\n` +
      `*Please confirm availability.*`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setIsSubmitted(true);
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-white w-full">
      <Navbar currentView="grooming" onNavigate={onNavigate} />

      {/* Hero Section */}
      <div className="relative h-[32vh] md:h-[48vh] overflow-hidden border-b-4 border-cat-black mt-20">
        <img
          src={withBase('/images/sushigrooming.png')}
          alt="Premium Full Grooming"
          className="groom-hero-img absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-cat-yellow/30 flex items-center justify-center">
          <div className="groom-animate bg-white/95 backdrop-blur-md p-6 md:p-8 border-4 border-cat-black rounded-3xl shadow-[8px_8px_0px_0px_#f58b05] mx-4 text-center">
            <h1 className="text-3xl md:text-5xl font-black text-cat-black uppercase leading-none">
              {t.groomingPage.heroTitle}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-14">
        {/* Philosophy */}
        <div className="groom-animate text-center mb-14">
          <div className="inline-block bg-cat-blue border-4 border-cat-black px-6 py-3 rounded-full shadow-[6px_6px_0px_0px_#1a1a1a] mb-6">
            <h2 className="text-xl md:text-2xl font-black uppercase text-cat-black">
              {t.groomingPage.philosophyBadge}
            </h2>
          </div>
          <p className="text-lg md:text-2xl font-bold leading-relaxed text-gray-800 max-w-4xl mx-auto">
            {t.groomingPage.philosophyText}
          </p>
        </div>

        {/* Menu Header */}
        <div className="text-center mb-10">
          <div className="inline-block relative">
            <div className="absolute inset-0 bg-cat-yellow transform translate-x-2 translate-y-2 rounded-full border-4 border-cat-black" />
            <div className="relative bg-white border-4 border-cat-black px-10 py-4 rounded-full flex items-center gap-3">
              <Scissors className="w-7 h-7 text-cat-black" />
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                {t.groomingPage.menuTitle}
              </h2>
              <Scissors className="w-7 h-7 text-cat-black transform scale-x-[-1]" />
            </div>
          </div>
          <p className="text-sm font-bold text-gray-500 mt-4">{t.groomingPage.menuHint}</p>
        </div>

        {/* Interactive Playful Menu Card */}
        <section className="groom-animate bg-white rounded-3xl border-4 border-cat-black p-6 md:p-10 shadow-[8px_8px_0px_0px_#1a1a1a] mb-12 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-black text-gray-500 uppercase tracking-wider text-sm border-b-2 border-gray-100 pb-2">
                {t.groomingPage.basicRatesTitle}
              </h3>
              {t.groomingPage.tiers.map((tier) => {
                const selected = tier.id === selectedTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`w-full flex justify-between items-center p-3.5 rounded-2xl border-2 text-left transition-all ${
                      selected
                        ? 'bg-cat-yellow border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]'
                        : 'bg-gray-50 border-gray-200 hover:border-cat-black'
                    }`}
                  >
                    <div>
                      <span className="font-black text-base md:text-lg block">{tier.label}</span>
                      <span className="text-xs text-gray-600 font-medium">{tier.note}</span>
                    </div>
                    <span className="font-black text-xl tabular-nums">RM{tier.price}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <h3 className="font-black text-gray-500 uppercase tracking-wider text-sm border-b-2 border-gray-100 pb-2">
                {t.groomingPage.addOnsTitle}
              </h3>
              {t.groomingPage.addOns.map((addon) => {
                const active = selectedAddOns.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddOn(addon.id)}
                    className={`w-full flex justify-between items-center p-3.5 rounded-2xl border-2 text-left transition-all ${
                      active
                        ? 'bg-cat-green border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]'
                        : 'bg-gray-50 border-gray-200 hover:border-cat-black'
                    }`}
                  >
                    <span className="font-black text-base md:text-lg flex items-center gap-2">
                      {active && <Check size={18} />}
                      {addon.label}
                    </span>
                    <span className="font-black text-lg tabular-nums">+RM{addon.price}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setNeedsDematting((v) => !v)}
                className={`w-full flex justify-between items-center p-3.5 rounded-2xl border-2 text-left transition-all ${
                  needsDematting
                    ? 'bg-cat-orange border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]'
                    : 'bg-gray-50 border-gray-200 hover:border-cat-black'
                }`}
              >
                <span className="font-black text-base md:text-lg flex items-center gap-2">
                  {needsDematting && <Check size={18} />}
                  {t.groomingPage.demattingLabel}
                </span>
                <span className="font-black text-base tabular-nums">RM10 - RM50</span>
              </button>
            </div>
          </div>

          <div className="bg-cat-black text-white rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-cat-yellow block">
                {t.groomingPage.estimateLabel}
              </span>
              <div className="text-2xl md:text-3xl font-black tabular-nums">
                {selectedTier.label} —{' '}
                <span className="text-cat-yellow">
                  RM{estimatedTotal}{needsDematting ? '+' : ''}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setIsModalOpen(true);
              }}
              className="bg-cat-yellow text-cat-black text-lg font-black uppercase py-3.5 px-8 rounded-full hover:bg-cat-orange transition-all border-2 border-white"
            >
              {t.groomingPage.bookBtn}
            </button>
          </div>

          <div className="bg-cat-pale-blue/60 p-6 rounded-2xl border-2 border-cat-black">
            <h4 className="font-black text-lg mb-4 uppercase">{t.groomingPage.fullGroomTitle}</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-2.5 gap-x-4 text-sm font-bold text-gray-800">
              {[
                'Assessment',
                'Nail Clipping',
                'Eye & Ear Cleaning',
                'Brushing',
                'Paw Trimming',
                'Sanitary Trim',
                'Degreasing',
                'Bubble Bath',
                'Treatment Shampoo',
                'Conditioner',
                'Blow-dry',
                'Paw Balm',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-cat-red rounded-full border border-cat-black" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rituals (Informational Only) */}
        <section className="groom-animate mb-14">
          <h2 className="text-3xl font-black uppercase mb-6 text-center">{t.groomingPage.ritualsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.groomingPage.rituals.map((ritual, idx) => {
              const Icon = RITUAL_STYLE[idx]?.icon || Sparkles;
              const color = RITUAL_STYLE[idx]?.color || 'bg-[#c4e9f2]';
              return (
                <div
                  key={ritual.title}
                  className={`p-6 rounded-2xl border-4 border-cat-black ${color} flex gap-4 items-start shadow-[6px_6px_0px_0px_#1a1a1a]`}
                >
                  <div className="bg-white p-3 rounded-xl border-2 border-cat-black shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-black text-xl mb-1">{ritual.title}</h3>
                    <p className="text-gray-800 font-medium leading-snug">{ritual.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Policies */}
        <section className="groom-animate bg-gray-50 border-4 border-cat-black rounded-3xl p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">
          <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
            <Info className="w-6 h-6" /> {t.groomingPage.policiesTitle}
          </h2>
          <div className="space-y-5 text-sm text-gray-700">
            <div>
              <h4 className="font-black text-base mb-1">General Notes</h4>
              <p>
                Duration varies by coat/behavior. Steps may be modified for cat's welfare. Safety is our top priority. Minor dematting included; severe matting incurs RM10-RM50 fee.
              </p>
            </div>
            <div>
              <h4 className="font-black text-base mb-1">Kitten Policy (Under 6 months AND under 4kg)</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li>Must have completed vaccination series for full groom.</li>
                <li>Heavier kittens charged at adult rates.</li>
                <li>Pre-bath degreasing only for 6mo+ vaccinated cats. Younger kittens receive gentle shampoo only.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-base mb-1">Flea &amp; Tick Policy</h4>
              <p>
                Cats must be parasite-free. Inspection/Handling surcharge of <span className="font-bold text-cat-red">RM30</span> applies if found. May be sent home for treatment.
              </p>
            </div>
            <div>
              <h4 className="font-black text-base mb-1">Aggressive Cat Policy</h4>
              <p>
                Aggressive/highly stressed cats <span className="font-bold">not accepted</span>. If aggression occurs, service stops, <span className="font-bold text-cat-red">RM30 handling fee</span> applies, and owner must collect immediately.
              </p>
            </div>
            <div>
              <h4 className="font-black text-base mb-1">Liability</h4>
              <p>
                Owners assume all risks associated with grooming. We are not liable for pre-existing conditions or stress-related events. All known medical conditions must be disclosed.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Booking Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.groomingPage.modalTitle}>
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="bg-cat-cream border-2 border-cat-black rounded-xl p-4 text-sm">
              <p className="font-black">{selectedTier.label}</p>
              <p className="text-xs font-bold text-gray-700 mt-1">
                {t.groomingPage.estTotal}: RM{estimatedTotal}{needsDematting ? '+' : ''}
              </p>
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">{t.rooms.yourName}</label>
              <input
                required
                type="text"
                className="w-full border-2 border-gray-300 rounded-xl p-3 font-medium focus:border-cat-black focus:outline-none"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">{t.groomingPage.catNameBreed}</label>
              <input
                required
                type="text"
                className="w-full border-2 border-gray-300 rounded-xl p-3 font-medium focus:border-cat-black focus:outline-none"
                placeholder="Luna (Persian)"
                value={formData.catName}
                onChange={(e) => setFormData({ ...formData, catName: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">{t.groomingPage.preferredDate}</label>
              <input
                required
                type="text"
                className="w-full border-2 border-gray-300 rounded-xl p-3 font-medium focus:border-cat-black focus:outline-none"
                placeholder="This Saturday, 2pm"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-cat-black text-white font-black uppercase py-4 rounded-xl hover:bg-cat-green hover:text-cat-black border-2 border-cat-black transition-colors flex items-center justify-center gap-2"
            >
              <Scissors size={20} />
              <span>{t.groomingPage.requestWhatsapp}</span>
            </button>
          </form>
        ) : (
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-cat-green/40 border-2 border-cat-black text-cat-black rounded-full flex items-center justify-center mx-auto mb-5">
              <Sparkles size={36} />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">{t.groomingPage.requestSent}</h3>
            <p className="text-gray-600 mb-6">{t.groomingPage.redirectingGroom}</p>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setIsSubmitted(false);
              }}
              className="bg-cat-black text-white px-6 py-2.5 rounded-xl font-bold"
            >
              {t.rooms.close}
            </button>
          </div>
        )}
      </Modal>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Grooming;
