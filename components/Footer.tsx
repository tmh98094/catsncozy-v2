import React from 'react';
import {
  Instagram,
  Facebook,
  MessageCircle,
  MapPin,
  Phone,
  Clock,
  ArrowUp,
  Navigation,
} from 'lucide-react';
import { ViewState } from '../types';
import { CHECK_IN_WINDOW, CHECK_OUT_WINDOW, WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface FooterProps {
  onNavigate: (view: ViewState) => void;
}

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=2C-3+Tingkat+Kenari,+Desaria,+11900+Bayan+Lepas,+Penang';
const WAZE_URL =
  'https://waze.com/ul?q=2C-3%20Tingkat%20Kenari%2C%20Desaria%2C%2011900%20Bayan%20Lepas%2C%20Penang&navigate=yes';

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-16 pt-8">
      <div className="bg-cat-black text-white pt-14 pb-28 md:pb-12 px-6 md:px-8 rounded-t-[2.5rem] border-t-8 border-cat-yellow shadow-[0px_-10px_40px_rgba(0,0,0,0.12)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-5 text-center md:text-left">
              <img src={withBase('/images/footer.png')} alt="Cats & Cozy" className="h-28 w-auto mx-auto md:mx-0 md:-ml-3" />
              <p className="text-gray-300 text-base max-w-sm mx-auto md:mx-0 leading-relaxed font-medium">
                {t.footer.tagline}
              </p>
              <div className="flex justify-center md:justify-start gap-3">
                <a
                  href="https://www.instagram.com/thecatsandcozy?igsh=dnQ4OXhkcTJ2cWpt&utm_source=qr"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="bg-white/10 p-3 rounded-full hover:bg-purple-500 hover:text-white transition-all"
                >
                  <Instagram size={22} />
                </a>
                <a
                  href="https://www.facebook.com/share/1aVkxN1zxt/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="bg-white/10 p-3 rounded-full hover:bg-blue-600 hover:text-white transition-all"
                >
                  <Facebook size={22} />
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="bg-white/10 p-3 rounded-full hover:bg-green-500 hover:text-white transition-all"
                >
                  <MessageCircle size={22} />
                </a>
                <a
                  href="https://xhslink.com/m/65osfCrbkAl"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Xiaohongshu"
                  title="Xiaohongshu"
                  className="bg-white/10 p-3 rounded-full hover:bg-red-500 hover:text-white transition-all"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972.794.794 0 0 0-.884-.618.795.795 0 0 0-.692.794c0 .101-.002.666.001.777zm-11.509 4.808c-.203.001-1.353.004-1.685.003a2.528 2.528 0 0 1-.766-.126.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124.66.01 1.32.002 1.981 0 .01 0 .02-.006.023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01a.834.834 0 0 0-.01.08c-.027.397-.038.495-.234 3.06-.012.24-.034.389-.135.607-.026.057-.033.042.003.112.046.092.681 1.523.787 1.74.008.015.011.02.017.02.008 0 .033-.026.047-.044.147-.187.268-.391.371-.606.306-.635.44-1.325.486-1.706.014-.11.021-.22.03-.33l.204-2.616.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.427 1.427 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.443.443 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293c.076.982.153 1.964.233 2.946.05.4.186 1.085.487 1.706.103.215.223.419.37.606.015.018.037.051.048.049.02-.003.742-1.642.804-1.765.036-.07.03-.055.003-.112zm3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56c-.01 0-.02.006-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.534.534 0 0 0-.02.191.46.46 0 0 0 .23.378.981.981 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.53.53 0 0 0-.023.172.465.465 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001c.01 0 .02-.006.023-.015l.575-1.28a.025.025 0 0 0-.024-.035zm-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829 0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047.001.037.465 1.064.555 1.263.01.02.03.033.051.033.157.003.767.009.938-.014.153-.02.3-.06.438-.132.3-.156.49-.419.595-.765.052-.172.075-.353.075-.533.002-2.33 0-4.66-.007-6.991a.032.032 0 0 0-.032-.032zm11.784 6.896c0-.014-.01-.021-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084-.37 0-1.11-.002-1.304 0-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036c.006.01.013.008.058.008 1.748.003 3.495.002 5.243.002.03-.001.034-.006.035-.033v-1.539zm4.177-3.43c0 .013-.007.023-.02.024-.346.006-.692.004-1.037.004-.014-.002-.022-.01-.022-.024-.005-.434-.007-.869-.01-1.303 0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015.093.025.16.107.165.204.006.431.002 1.153.001 1.153zm2.67.244a1.953 1.953 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21c0-.132-.007-.263-.025-.394a1.823 1.823 0 0 0-.153-.53 1.533 1.533 0 0 0-.677-.71 2.167 2.167 0 0 0-1-.258c-.153-.003-.567 0-.72 0-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007c-.006.006-.008.012-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128V11.19s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003c.098 0 .191.02.28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185 0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033.184.437.374.871.57 1.303a.045.045 0 0 0 .04.026c.17.005.34.002.51.003.15-.002.517.004.666-.01a2.03 2.03 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981c0-.128-.01-.254-.034-.38 0 .078-.029-.641-.724-.998z" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@cats.cozy?_r=1&_t=ZS-933oorV1iq5"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="bg-white/10 p-3 rounded-full hover:bg-white hover:text-cat-black transition-all"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 text-center md:text-left">
              <h4 className="text-cat-yellow font-black uppercase tracking-widest text-lg mb-6">
                {t.footer.explore}
              </h4>
              <ul className="space-y-3 font-bold text-gray-300">
                <li><button type="button" onClick={() => onNavigate('home')} className="hover:text-cat-blue transition-colors">{t.footer.links.home}</button></li>
                <li><button type="button" onClick={() => onNavigate('board')} className="hover:text-cat-blue transition-colors">{t.footer.links.boarding}</button></li>
                <li><button type="button" onClick={() => onNavigate('grooming')} className="hover:text-cat-blue transition-colors">{t.footer.links.grooming}</button></li>
                <li><button type="button" onClick={() => onNavigate('adopt')} className="hover:text-cat-blue transition-colors">{t.footer.links.adoption}</button></li>
                <li><button type="button" onClick={() => onNavigate('about')} className="hover:text-cat-blue transition-colors">{t.footer.links.about}</button></li>
                <li><button type="button" onClick={() => onNavigate('community')} className="hover:text-cat-blue transition-colors">{t.footer.links.community}</button></li>
                <li><button type="button" onClick={() => onNavigate('privacy')} className="hover:text-cat-blue transition-colors">{t.footer.links.privacy}</button></li>
              </ul>
            </div>

            {/* Contact, Hours & Directions */}
            <div className="md:col-span-4 text-center md:text-left space-y-5">
              <h4 className="text-cat-yellow font-black uppercase tracking-widest text-lg mb-2">
                {t.footer.visitUs}
              </h4>
              <ul className="space-y-4 text-gray-300 font-medium">
                <li className="flex flex-col md:flex-row items-center md:items-start gap-3 justify-center md:justify-start">
                  <MapPin className="text-cat-blue shrink-0" />
                  <span>2C-3 Tingkat Kenari, Desaria, 11900 Bayan Lepas, Penang</span>
                </li>
                <li className="flex flex-wrap justify-center md:justify-start gap-2">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-cat-blue text-cat-black text-xs font-black px-3.5 py-1.5 rounded-full hover:bg-cat-yellow transition-colors"
                  >
                    <MapPin size={13} />
                    <span>{t.footer.openMaps}</span>
                  </a>
                  <a
                    href={WAZE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-white text-cat-black text-xs font-black px-3.5 py-1.5 rounded-full hover:bg-cat-yellow transition-colors"
                  >
                    <Navigation size={13} />
                    <span>{t.footer.waze}</span>
                  </a>
                </li>
                <li className="flex flex-col md:flex-row items-center md:items-start gap-3 justify-center md:justify-start">
                  <Phone className="text-cat-blue shrink-0" />
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="hover:text-white">+60 16-609 3035</a>
                </li>
              </ul>

              <div className="bg-white/10 border border-white/15 rounded-2xl p-4 inline-block text-left">
                <div className="flex items-center gap-2 text-cat-yellow font-black uppercase text-xs tracking-wider mb-1.5">
                  <Clock size={14} /> {t.footer.boardingHours}
                </div>
                <p className="text-sm text-gray-200"><strong className="text-white">{t.hero.checkInLabel}:</strong> {CHECK_IN_WINDOW}</p>
                <p className="text-sm text-gray-200"><strong className="text-white">{t.hero.checkOutLabel}:</strong> {CHECK_OUT_WINDOW}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm font-bold uppercase tracking-wider">
            <p>© {new Date().getFullYear()} Cats &amp; Cozy. All rights reserved.</p>
            <button type="button" onClick={scrollToTop} className="flex items-center gap-2 hover:text-cat-yellow transition-colors">
              {t.footer.backToTop} <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
