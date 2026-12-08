import React, { useEffect } from 'react';
import { Shield, Lock, FileText, Smartphone } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ViewState } from '../types';

interface PrivacyPolicyProps {
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack, onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-cat-pale-blue">
      <Navbar currentView="privacy" onNavigate={onNavigate} />

      <main className="pt-32 pb-16 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border-4 border-cat-black shadow-[8px_8px_0px_0px_#1a1a1a] p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-cat-blue text-cat-black rounded-full border-4 border-cat-black flex items-center justify-center mx-auto mb-5 shadow-md">
              <Shield size={38} />
            </div>
            <h1 className="text-3xl md:text-5xl font-black uppercase mb-3">Your Privacy Matters</h1>
            <p className="text-gray-600 font-medium">
              Effective Date: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="space-y-8 text-gray-800 leading-relaxed font-medium">
            <section>
              <h2 className="flex items-center gap-3 text-2xl font-black uppercase mb-3 text-cat-black border-b-4 border-cat-yellow pb-1 inline-block">
                <FileText className="text-cat-sky" /> 1. Introduction
              </h2>
              <p>
                Welcome to <strong>Cats &amp; Cozy</strong>. We value your trust and are committed to protecting your personal information when you visit our website or enquire about boarding, grooming, or adoption.
              </p>
            </section>

            <section>
              <h2 className="flex items-center gap-3 text-2xl font-black uppercase mb-3 text-cat-black border-b-4 border-cat-yellow pb-1 inline-block">
                <Lock className="text-cat-sky" /> 2. Information We Collect
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Personal Identity:</strong> Your Name.</li>
                <li><strong>Contact Information:</strong> Phone Number (for WhatsApp communication) and Email Address.</li>
                <li><strong>Pet Details:</strong> Cat's Name, Breed, Medical Conditions, and Dietary Requirements.</li>
                <li><strong>Booking Details:</strong> Dates of stay and service preferences.</li>
              </ul>
            </section>

            <section>
              <h2 className="flex items-center gap-3 text-2xl font-black uppercase mb-3 text-cat-black border-b-4 border-cat-yellow pb-1 inline-block">
                <Smartphone className="text-cat-sky" /> 3. How We Use Your Data
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Booking Coordination:</strong> To reserve suites, schedule grooming sessions, and review adoption enquiries.</li>
                <li><strong>Communication via WhatsApp:</strong> Form submissions pre-fill a WhatsApp message for direct communication.</li>
                <li><strong>Emergency Contact:</strong> To reach you immediately regarding your pet's well-being.</li>
              </ul>
            </section>

            <section>
              <h2 className="flex items-center gap-3 text-2xl font-black uppercase mb-3 text-cat-black border-b-4 border-cat-yellow pb-1 inline-block">
                <Shield className="text-cat-sky" /> 4. Data Security
              </h2>
              <p>
                We implement reasonable security measures to maintain the safety of your personal information. We do <strong>not</strong> sell, trade, or rent your personal identification information to others.
              </p>
            </section>

            <section className="bg-cat-cream p-6 rounded-2xl border-2 border-cat-black">
              <h3 className="text-xl font-black uppercase mb-2">Questions?</h3>
              <p className="mb-3">If you have any questions about this Privacy Policy, please contact us via WhatsApp.</p>
              <button type="button" onClick={onBack} className="text-cat-tangerine font-black hover:underline">
                Back to Home
              </button>
            </section>
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default PrivacyPolicy;
