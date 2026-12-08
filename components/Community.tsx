import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  FileText,
  Heart,
  MessageCircle,
  Shield,
  Users,
} from 'lucide-react';
import { ViewState } from '../types';
import Navbar from './Navbar';
import Footer from './Footer';
import { WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';

interface CommunityProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const TERMS = [
  { title: '1. Eligibility & Approval', items: ['1.1 Adoption is open to individuals aged 21 years and above.', '1.2 All adoption enquiries are subject to assessment and approval.', '1.3 Submission of an enquiry does not guarantee adoption or availability.'] },
  { title: '2. Adoption Process', items: ['2.1 All adoptions are subject to a screening and matching process.', '2.2 We reserve the right to decline, pause, or discontinue an adoption at any stage if we believe the placement is not in the cat’s best interest.', '2.3 Availability of cats may change without notice.'] },
  { title: '3. Adoption Agreement', items: ['3.1 Approved adopters are required to review and sign a legally binding Adoption Agreement before adoption is finalised.', '3.2 The Adoption Agreement outlines adopter responsibilities, welfare obligations, and conditions relating to rehoming or return.', '3.3 Adoption will not proceed unless the agreement is fully executed.'] },
  { title: '4. Health & Disclosure', items: ['4.1 Health and background information will be disclosed to the best of our knowledge at the time of adoption.', '4.2 We do not guarantee future health, temperament, or behaviour, as these may change with environment and care.'] },
  { title: '5. Adopter Responsibilities', items: ['5.1 Adoption is a lifelong commitment.', '5.2 Adopters agree to provide appropriate veterinary care, nutrition, housing, and emotional support.', '5.3 Cats must not be abandoned, resold, or transferred without prior communication and consent.'] },
  { title: '6. Returns & Rehoming', items: ['6.1 If an adoption does not work out, adopters must notify us or the relevant rescue/foster partner immediately.', '6.2 Cats must not be surrendered to shelters, third parties, or abandoned under any circumstances.'] },
  { title: '7. Liability', items: ['7.1 Upon completion of adoption and execution of the Adoption Agreement, responsibility for the cat transfers fully to the adopter.', '7.2 We are not liable for post-adoption medical, behavioural, or adjustment issues.'] },
  { title: '8. Amendments', items: ['8.1 We reserve the right to amend these Adoption Terms & Conditions at any time.'] },
];

const Community: React.FC<CommunityProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.community-animate', {
        y: 32,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-cat-cream">
      <Navbar currentView="community" onNavigate={onNavigate} />

      <div className="max-w-7xl mx-auto px-4 pt-32 md:pt-36">
        <div className="community-animate text-center mb-14">
          <div className="inline-block mb-4">
            <div className="bg-cat-blue text-cat-black font-black uppercase text-sm tracking-widest px-4 py-2 rounded-full border-2 border-cat-black shadow-[4px_4px_0px_0px_#000]">
              {t.communityPage.badge}
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black uppercase text-cat-black mb-4 tracking-tight leading-none">
            {t.communityPage.title}
          </h1>
          <p className="text-xl md:text-2xl font-bold text-gray-600 uppercase tracking-widest max-w-2xl mx-auto">
            {t.communityPage.subtitle}
          </p>
        </div>

        {/* Intro Card */}
        <div className="community-animate bg-white rounded-3xl p-8 md:p-10 mb-14 border-4 border-cat-black shadow-[10px_10px_0px_0px_#000]">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-4">
            {t.communityPage.commitmentTitle}
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-gray-800 font-medium">
            {t.communityPage.commitmentBody}
          </p>
          <div className="mt-6 flex items-center gap-3 text-cat-sky font-bold">
            <Heart className="fill-current" />
            <span>{t.communityPage.valuesNote}</span>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="community-animate grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-3xl overflow-hidden border-4 border-cat-black shadow-[8px_8px_0px_0px_#000] flex flex-col">
            <div className="bg-cat-tangerine p-6 border-b-4 border-cat-black flex items-center gap-4">
              <div className="bg-white p-3 rounded-xl border-2 border-cat-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <Heart className="w-7 h-7 text-black" />
              </div>
              <h2 className="text-xl font-black uppercase text-cat-black">
                {t.communityPage.adoptionTitle}
              </h2>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between space-y-4 text-gray-800">
              <div className="space-y-3">
                <p className="font-bold text-lg">{t.adoptionPage.philosophyTitle}</p>
                <p>{t.adoptionPage.philosophyBody}</p>
                <div className="bg-cat-cream p-4 rounded-xl border-2 border-cat-black">
                  <p className="italic font-bold text-cat-black">{t.adoptionPage.philosophyQuote}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('adopt')}
                className="w-full bg-cat-black text-white font-black uppercase py-3 rounded-xl hover:bg-cat-tangerine transition-colors border-2 border-cat-black"
              >
                {t.communityPage.meetAdoptableBtn}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border-4 border-cat-black shadow-[8px_8px_0px_0px_#000] flex flex-col">
            <div className="bg-cat-sky p-6 border-b-4 border-cat-black flex items-center gap-4">
              <div className="bg-white p-3 rounded-xl border-2 border-cat-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <Shield className="w-7 h-7 text-black" />
              </div>
              <h2 className="text-xl font-black uppercase text-cat-black">
                {t.communityPage.rescueTitle}
              </h2>
            </div>
            <div className="p-6 flex-grow space-y-4 text-gray-800">
              <p>
                While we are not a rescue organisation, we actively support rescue and fostering efforts by working alongside independent rescuers and fosterers who share our values.
              </p>
              <p>
                Fostering provides cats — especially kittens, shy cats, or those recovering from stress — with the stability they need while awaiting adoption.
              </p>
              <div className="bg-cat-pale-blue p-4 rounded-xl border-2 border-cat-black">
                <p className="font-black mb-2 uppercase text-xs tracking-wider">Our involvement focuses on:</p>
                <ul className="space-y-1.5 font-medium text-sm list-disc pl-4">
                  <li>Supporting ethical rescue</li>
                  <li>Creating pathways to adoption</li>
                  <li>Advocating responsible ownership</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border-4 border-cat-black shadow-[8px_8px_0px_0px_#000] flex flex-col">
            <div className="bg-cat-amber p-6 border-b-4 border-cat-black flex items-center gap-4">
              <div className="bg-white p-3 rounded-xl border-2 border-cat-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <Users className="w-7 h-7 text-black" />
              </div>
              <h2 className="text-xl font-black uppercase text-cat-black">
                {t.communityPage.responsibilityTitle}
              </h2>
            </div>
            <div className="p-6 flex-grow space-y-4 text-gray-800">
              <p>
                Rescue, fostering, and adoption are collective efforts grounded in responsibility rather than urgency.
              </p>
              <p>
                Together, we can help more cats move from uncertainty to safety — and into homes where they are truly valued.
              </p>
              <div className="bg-cat-cream p-4 rounded-xl border-2 border-cat-black">
                <p className="font-bold text-cat-black">
                  Every cat deserves a life shaped by care, patience, and understanding.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="community-animate bg-[#c4e9f2] text-cat-black rounded-3xl p-8 md:p-14 mb-16 text-center border-4 border-cat-black shadow-[10px_10px_0px_0px_#7fbbdd]">
          <MessageCircle className="w-14 h-14 mx-auto mb-6 text-cat-tangerine animate-bounce" />
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 leading-tight">
            {t.communityPage.ctaTitle}
          </h2>
          <p className="text-lg font-medium text-gray-700 max-w-2xl mx-auto mb-8 bg-white/75 p-5 rounded-2xl border-2 border-cat-black/20">
            {t.communityPage.ctaBody}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('adopt')}
              className="inline-flex items-center gap-3 bg-white text-cat-black font-black text-lg px-8 py-4 rounded-2xl border-4 border-cat-black hover:bg-cat-black hover:text-white transition-all shadow-[6px_6px_0px_0px_#000]"
            >
              <Heart className="w-5 h-5 text-cat-red fill-current" />
              <span className="uppercase">{t.communityPage.meetAdoptableBtn}</span>
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'm interested in your community and adoption initiatives.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-cat-tangerine text-white font-black text-lg px-8 py-4 rounded-2xl border-4 border-cat-black hover:bg-cat-amber hover:text-cat-black transition-all shadow-[6px_6px_0px_0px_#000]"
            >
              <span className="uppercase">{t.communityPage.connectWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Terms */}
        <div className="max-w-3xl mx-auto pb-8">
          <button
            type="button"
            onClick={() => setIsTermsOpen(!isTermsOpen)}
            className={`w-full flex items-center justify-between p-6 rounded-2xl border-4 transition-all ${
              isTermsOpen
                ? 'bg-cat-black text-white border-cat-black'
                : 'bg-white text-cat-black border-cat-black shadow-[4px_4px_0px_0px_#000]'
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
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Community;
