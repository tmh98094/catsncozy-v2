import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Minus,
  Phone,
  Plus,
  SlidersHorizontal,
  Users,
  Video,
} from 'lucide-react';
import { Modal } from './Modal';
import { BookingFormData, RoomType } from '../types';
import { CHECK_IN_WINDOW, CHECK_OUT_WINDOW, WHATSAPP_NUMBER } from '../constants';
import { useLanguage } from '../utils/LanguageContext';
import { withBase } from '../utils/assetUrl';

interface RoomShowcaseProps {
  title?: string;
  subtitle?: string;
  items: RoomType[];
}

const RoomShowcase: React.FC<RoomShowcaseProps> = ({ title, subtitle, items }) => {
  const { lang, t } = useLanguage();

  // Interactive Stay Estimator
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [catCount, setCatCount] = useState(1);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);

  // Mobile horizontal carousel tracking
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Per-card gallery index
  const [cardImageIndex, setCardImageIndex] = useState<Record<number, number>>({});

  // Modal state
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [selectedRoomImageIndex, setSelectedRoomImageIndex] = useState(0);
  const [isBookingMode, setIsBookingMode] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    catName: '',
    dates: '',
    notes: '',
  });

  const nights = useMemo(() => {
    if (!checkInDate || !checkOutDate) return 2;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkInDate, checkOutDate]);

  const hasCustomDates = Boolean(checkInDate && checkOutDate);
  const totalSlides = items.length + 1;

  const computeEstimate = (room: RoomType) => {
    const fits = catCount <= room.maxCount;
    const extraCats = Math.max(0, catCount - room.standardCount);
    const nightlyRate = room.price + extraCats * 10;
    const total = nightlyRate * nights;
    return { fits, extraCats, nightlyRate, total };
  };

  const handleBookClick = (room: RoomType) => {
    const { total, fits } = computeEstimate(room);
    const dateLabel = hasCustomDates
      ? `${checkInDate} to ${checkOutDate} (${nights} ${nights === 1 ? 'night' : 'nights'})`
      : '';
    setSelectedRoom(room);
    setIsBookingMode(true);
    setIsSubmitted(false);
    setFormData({
      name: '',
      catName: '',
      dates: dateLabel,
      notes: fits
        ? `${catCount} ${catCount === 1 ? 'cat' : 'cats'} • Est. RM${total} (${nights} nights)`
        : `${catCount} cats`,
    });
  };

  const handleOpenGallery = (room: RoomType, startIdx = 0) => {
    setSelectedRoom(room);
    setSelectedRoomImageIndex(startIdx);
    setIsBookingMode(false);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;

    const containerCenter = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(containerCenter - childCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });
    setActiveSlideIndex(closestIdx);
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({
        left: Math.max(0, target.offsetLeft - 16),
        behavior: 'smooth',
      });
      setActiveSlideIndex(clamped);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*🏨 BOARDING BOOKING INQUIRY*%0A` +
      `Hi, I would like to book a Boarding slot!%0A%0A` +
      `*Booking Details:*%0A` +
      `🏠 Suite: ${selectedRoom?.name}%0A` +
      `🐱 Cat Name: ${formData.catName} (${catCount} ${catCount === 1 ? 'cat' : 'cats'})%0A` +
      `📅 Dates: ${formData.dates}%0A` +
      `🕒 Check-in: ${CHECK_IN_WINDOW} | Check-out: ${CHECK_OUT_WINDOW}%0A%0A` +
      `*My Details:*%0A` +
      `👤 Owner: ${formData.name}%0A` +
      `📝 Notes: ${formData.notes || 'None'}%0A%0A` +
      `---------------------------%0A` +
      `*Please confirm availability.*`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
    setIsSubmitted(true);
  };

  const catLabel = catCount === 1 ? t.rooms.catSingle : t.rooms.catPlural;
  const nightLabel = nights === 1 ? t.rooms.nightSingle : t.rooms.nightPlural;

  return (
    <section className="py-12 px-4 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-8 md:mb-10">
            {title && <h3 className="text-3xl md:text-5xl font-black mb-3 uppercase">{title}</h3>}
            {subtitle && (
              <p className="text-base md:text-xl text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}

        {/* MOBILE STICKER PULLER */}
        <div className="md:hidden mb-6">
          <div className="bg-cat-cream border-4 border-cat-black rounded-2xl shadow-[5px_5px_0px_0px_#1a1a1a] overflow-hidden">
            <button
              type="button"
              onClick={() => setIsEstimatorOpen((prev) => !prev)}
              aria-expanded={isEstimatorOpen}
              className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-cat-yellow border-2 border-cat-black flex items-center justify-center shrink-0">
                  <SlidersHorizontal size={17} className="text-cat-black" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-black uppercase tracking-wider text-gray-600 block">
                    {t.rooms.estimatorTitle}
                  </span>
                  <span className="text-sm font-black text-cat-black truncate block tabular-nums">
                    {catCount} {catLabel} ·{' '}
                    {hasCustomDates ? `${nights} ${nightLabel}` : t.rooms.preview2Nights}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 bg-cat-black text-white text-xs font-black uppercase px-3.5 py-1.5 rounded-full shrink-0">
                <span>{isEstimatorOpen ? t.rooms.done : t.rooms.adjust}</span>
                {isEstimatorOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </span>
            </button>

            {isEstimatorOpen && (
              <div className="px-4 pb-4 pt-2 border-t-2 border-cat-black/15 space-y-3 bg-white/70">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      className="block text-[11px] font-black uppercase text-cat-black mb-1"
                      htmlFor="v2-checkin-mob"
                    >
                      {t.rooms.checkIn} (3:30–5pm)
                    </label>
                    <input
                      id="v2-checkin-mob"
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full px-2.5 py-2 text-xs font-bold rounded-xl border-2 border-cat-black bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-black uppercase text-cat-black mb-1"
                      htmlFor="v2-checkout-mob"
                    >
                      {t.rooms.checkOut} (10–11:30am)
                    </label>
                    <input
                      id="v2-checkout-mob"
                      type="date"
                      value={checkOutDate}
                      min={checkInDate || undefined}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full px-2.5 py-2 text-xs font-bold rounded-xl border-2 border-cat-black bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center justify-between bg-white border-2 border-cat-black rounded-xl px-2.5 py-1.5 flex-1">
                    <button
                      type="button"
                      onClick={() => setCatCount((c) => Math.max(1, c - 1))}
                      disabled={catCount <= 1}
                      aria-label="Decrease cat count"
                      className="p-1 rounded-lg bg-cat-pale-blue border border-cat-black disabled:opacity-40"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-black text-xs tabular-nums flex items-center gap-1">
                      <Users size={14} />
                      {catCount} {catLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCatCount((c) => Math.min(5, c + 1))}
                      disabled={catCount >= 5}
                      aria-label="Increase cat count"
                      className="p-1 rounded-lg bg-cat-yellow border border-cat-black disabled:opacity-40"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsEstimatorOpen(false)}
                    className="bg-cat-yellow border-2 border-cat-black text-cat-black text-xs font-black uppercase px-4 py-2.5 rounded-xl shrink-0"
                  >
                    {t.rooms.apply}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP STAY ESTIMATOR BAR */}
        <div className="hidden md:block bg-cat-cream border-4 border-cat-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_#1a1a1a] mb-10">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-3">
              <label
                className="block text-xs font-black uppercase tracking-wide text-cat-black mb-1"
                htmlFor="v2-checkin"
              >
                {t.rooms.checkIn} ({CHECK_IN_WINDOW})
              </label>
              <input
                id="v2-checkin"
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold rounded-xl border-2 border-cat-black bg-white focus:outline-none"
              />
            </div>

            <div className="col-span-3">
              <label
                className="block text-xs font-black uppercase tracking-wide text-cat-black mb-1"
                htmlFor="v2-checkout"
              >
                {t.rooms.checkOut} ({CHECK_OUT_WINDOW})
              </label>
              <input
                id="v2-checkout"
                type="date"
                value={checkOutDate}
                min={checkInDate || undefined}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="w-full px-3 py-2 text-sm font-bold rounded-xl border-2 border-cat-black bg-white focus:outline-none"
              />
            </div>

            <div className="col-span-3">
              <span className="block text-xs font-black uppercase tracking-wide text-cat-black mb-1">
                {t.rooms.howManyCats}
              </span>
              <div className="flex items-center justify-between bg-white border-2 border-cat-black rounded-xl px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setCatCount((c) => Math.max(1, c - 1))}
                  disabled={catCount <= 1}
                  aria-label="Decrease cat count"
                  className="p-1 rounded-lg bg-cat-pale-blue border border-cat-black disabled:opacity-40"
                >
                  <Minus size={16} />
                </button>
                <span className="font-black text-sm tabular-nums flex items-center gap-1.5">
                  <Users size={15} />
                  {catCount} {catLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setCatCount((c) => Math.min(5, c + 1))}
                  disabled={catCount >= 5}
                  aria-label="Increase cat count"
                  className="p-1 rounded-lg bg-cat-yellow border border-cat-black disabled:opacity-40"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="col-span-3 bg-white border-2 border-cat-black rounded-xl px-4 py-2.5 flex items-center justify-between text-xs font-bold">
              <span className="flex items-center gap-1.5 text-cat-black">
                <Calendar size={15} className="text-cat-tangerine" />
                {hasCustomDates ? `${nights} ${nightLabel}` : t.rooms.preview2Nights}
              </span>
              <span className="text-gray-600">{t.rooms.extraCatNote}</span>
            </div>
          </div>
        </div>

        {/* SUITE CARDS */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-7"
        >
          {items.map((room) => {
            const activeImgIdx = cardImageIndex[room.id] ?? 0;
            const { fits, extraCats, nightlyRate, total } = computeEstimate(room);
            const roomImages = room.images || [];
            const hasMultiple = roomImages.length > 1;
            const localizedRoom = t.rooms.roomItems[room.id];
            const roomBadge = lang === 'en' ? room.badge || localizedRoom?.badge : localizedRoom?.badge || room.badge;
            const roomDesc = lang === 'en' ? room.description || localizedRoom?.description : localizedRoom?.description || room.description;
            const roomHighlights = lang === 'en' ? room.highlights || localizedRoom?.highlights : localizedRoom?.highlights || room.highlights;

            return (
              <article
                key={room.id}
                className={`flex-shrink-0 w-[84vw] max-w-[340px] snap-center md:w-auto md:max-w-none bg-white rounded-3xl overflow-hidden border-4 border-cat-black shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-[10px_10px_0px_0px_#1a1a1a] md:hover:-translate-y-1.5 transition-all duration-300 flex flex-col ${
                  fits ? '' : 'opacity-65'
                }`}
              >
                <div className="relative h-56 md:h-60 bg-cat-pale-blue border-b-4 border-cat-black overflow-hidden group">
                  {roomImages.length > 0 ? (
                    <img
                      src={withBase(roomImages[activeImgIdx] || roomImages[0])}
                      alt={`${room.name} interior`}
                      onClick={() => handleOpenGallery(room, activeImgIdx)}
                      className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      onClick={() => handleOpenGallery(room, 0)}
                      className="w-full h-full flex items-center justify-center text-sm font-bold text-gray-500 cursor-pointer"
                    >
                      No photo available
                    </div>
                  )}

                  <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                    {roomBadge && (
                      <span className="bg-cat-yellow text-cat-black text-xs font-black uppercase px-3 py-1 rounded-full border-2 border-cat-black shadow-sm">
                        {roomBadge}
                      </span>
                    )}
                    {!fits && (
                      <span className="bg-cat-red text-white text-xs font-black uppercase px-3 py-1 rounded-full border-2 border-cat-black">
                        {t.rooms.fitsMax} {room.maxCount}
                      </span>
                    )}
                  </div>

                  {hasMultiple && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCardImageIndex((prev) => ({
                            ...prev,
                            [room.id]: activeImgIdx > 0 ? activeImgIdx - 1 : room.images.length - 1,
                          }));
                        }}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border-2 border-cat-black flex items-center justify-center hover:bg-cat-yellow transition-colors"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next photo"
                        onClick={(e) => {
                          e.stopPropagation();
                          setCardImageIndex((prev) => ({
                            ...prev,
                            [room.id]: activeImgIdx < room.images.length - 1 ? activeImgIdx + 1 : 0,
                          }));
                        }}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border-2 border-cat-black flex items-center justify-center hover:bg-cat-yellow transition-colors"
                      >
                        <ChevronRight size={16} />
                      </button>
                      <div className="absolute bottom-3 right-3 bg-cat-black/85 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        {activeImgIdx + 1} / {room.images.length}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-5 md:p-6 flex flex-col flex-grow">
                  <div className="mb-3">
                    <h4 className="text-xl font-black uppercase mb-1">{room.name}</h4>
                    <p className="text-gray-600 text-sm leading-snug">{roomDesc}</p>
                  </div>

                  {roomHighlights && roomHighlights.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {roomHighlights.map((hl, idx) => (
                        <span
                          key={idx}
                          className="bg-cat-pale-blue text-cat-black text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-cat-black/15"
                        >
                          {hl}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto pt-3 border-t-2 border-gray-100 space-y-3">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-3xl font-black text-cat-red tabular-nums">
                            RM{room.price}
                          </span>
                          <span className="text-gray-500 text-xs font-bold">{t.rooms.perNight}</span>
                        </div>
                        <div className="text-xs text-gray-500 font-bold">
                          {t.rooms.capacityLabel}: {room.capacity} ({room.maxCapacity})
                        </div>
                      </div>

                      {fits ? (
                        <div className="text-right bg-cat-cream border-2 border-cat-black rounded-xl px-3 py-1.5">
                          <div className="text-[10px] font-black uppercase text-gray-600">
                            {t.rooms.estLabel} ({nights}n)
                          </div>
                          <div className="text-base font-black text-cat-black tabular-nums">
                            RM{total}
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs font-black text-cat-red uppercase">
                          {t.rooms.exceedsMax}
                        </span>
                      )}
                    </div>

                    {fits && extraCats > 0 && (
                      <p className="text-[11px] font-bold text-gray-500 tabular-nums">
                        RM{room.price}/n + RM{extraCats * 10}/n = RM{nightlyRate}/{t.rooms.nightSingle}
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenGallery(room, activeImgIdx)}
                        className="bg-gray-100 border-2 border-cat-black text-cat-black font-bold py-2.5 rounded-xl hover:bg-cat-yellow transition-colors text-sm"
                      >
                        {t.rooms.viewGallery}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBookClick(room)}
                        className="bg-cat-black text-white border-2 border-cat-black font-bold py-2.5 rounded-xl hover:bg-cat-blue hover:text-cat-black transition-colors text-sm flex items-center justify-center gap-1"
                      >
                        <span>{t.rooms.bookStay}</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Contact / Live Video Call Card */}
          <div
            onClick={() =>
              window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=Hi,%20I%20would%20like%20to%20request%20a%20video%20call%20to%20see%20the%20rooms!`,
                '_blank',
                'noopener,noreferrer'
              )
            }
            className="flex-shrink-0 w-[84vw] max-w-[340px] snap-center md:w-auto md:max-w-none bg-cat-yellow/25 rounded-3xl border-4 border-cat-black border-dashed hover:border-solid hover:bg-cat-yellow/40 transition-all duration-300 flex flex-col items-center justify-center text-center p-8 group cursor-pointer"
          >
            <div className="w-20 h-20 bg-green-500 text-white rounded-full border-4 border-cat-black flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
              <Video size={34} />
            </div>
            <h4 className="text-2xl font-black uppercase mb-2 text-cat-black">
              {t.rooms.wantMoreTitle}
            </h4>
            <p className="text-gray-700 font-bold text-base mb-6 max-w-xs">
              {t.rooms.wantMoreDescPre} <span className="text-cat-red">{t.rooms.liveVideoCall}</span>{' '}
              {t.rooms.wantMoreDescPost}
            </p>
            <button
              type="button"
              className="bg-cat-black text-white px-7 py-3 rounded-xl font-bold uppercase shadow-md group-hover:bg-green-600 transition-colors flex items-center gap-2"
            >
              <Phone size={18} />
              <span>{t.rooms.whatsappUs}</span>
            </button>
          </div>
        </div>

        {/* Mobile Left-Right Carousel Controls & Dots */}
        <div className="md:hidden flex items-center justify-center gap-3 mt-4">
          <button
            type="button"
            aria-label="Previous suite"
            onClick={() => scrollToSlide(activeSlideIndex - 1)}
            disabled={activeSlideIndex <= 0}
            className="p-2 rounded-full bg-white border-2 border-cat-black disabled:opacity-35 shadow-[2px_2px_0px_0px_#1a1a1a]"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to suite ${idx + 1}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2.5 rounded-full border border-cat-black transition-all ${
                  idx === activeSlideIndex ? 'w-7 bg-cat-yellow' : 'w-2.5 bg-white'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next suite"
            onClick={() => scrollToSlide(activeSlideIndex + 1)}
            disabled={activeSlideIndex >= totalSlides - 1}
            className="p-2 rounded-full bg-white border-2 border-cat-black disabled:opacity-35 shadow-[2px_2px_0px_0px_#1a1a1a]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Unified Gallery / Booking Modal */}
      <Modal
        isOpen={selectedRoom !== null}
        onClose={() => {
          setSelectedRoom(null);
          setIsBookingMode(false);
        }}
        title={isBookingMode ? `${t.rooms.bookingLabel}: ${selectedRoom?.name}` : selectedRoom?.name || 'Details'}
      >
        {selectedRoom && (
          <>
            {!isBookingMode ? (
              <div className="space-y-5">
                <div className="relative w-full bg-black/5 rounded-2xl overflow-hidden flex items-center justify-center min-h-[260px] max-h-[55vh]">
                  {selectedRoom.images?.[selectedRoomImageIndex] || selectedRoom.images?.[0] ? (
                    <img
                      src={withBase(selectedRoom.images[selectedRoomImageIndex] || selectedRoom.images[0])}
                      alt={`${selectedRoom.name} view`}
                      className="w-full h-full object-contain max-h-[55vh]"
                    />
                  ) : (
                    <span className="text-sm font-bold text-gray-500">No photo available</span>
                  )}
                  {selectedRoom.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white/85 hover:bg-white rounded-full border-2 border-cat-black"
                        onClick={() =>
                          setSelectedRoomImageIndex((prev) =>
                            prev > 0 ? prev - 1 : selectedRoom.images.length - 1
                          )
                        }
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white/85 hover:bg-white rounded-full border-2 border-cat-black"
                        onClick={() =>
                          setSelectedRoomImageIndex((prev) =>
                            prev < selectedRoom.images.length - 1 ? prev + 1 : 0
                          )
                        }
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                {selectedRoom.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                    {selectedRoom.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedRoomImageIndex(idx)}
                        className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          idx === selectedRoomImageIndex
                            ? 'border-cat-red ring-2 ring-cat-red'
                            : 'border-gray-200 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img src={withBase(img)} alt="thumb" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="bg-cat-pale-blue/50 p-5 rounded-2xl border-2 border-cat-black/15 space-y-4">
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {lang === 'en'
                      ? selectedRoom.description || t.rooms.roomItems[selectedRoom.id]?.description
                      : t.rooms.roomItems[selectedRoom.id]?.description || selectedRoom.description}
                  </p>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <div className="text-3xl font-black text-cat-red tabular-nums">
                        RM{selectedRoom.price}
                      </div>
                      <div className="text-xs font-bold text-gray-500 uppercase">
                        {t.rooms.perNight}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookClick(selectedRoom)}
                      className="bg-cat-black text-white px-7 py-3 rounded-xl font-bold hover:bg-cat-orange hover:text-cat-black border-2 border-cat-black transition-all flex items-center gap-2"
                    >
                      <span>{t.rooms.bookNow}</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ) : !isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-4 rounded-xl border-2 border-cat-black bg-cat-cream space-y-1">
                  <p className="font-black text-cat-black">
                    {t.rooms.bookingLabel}: {selectedRoom.name}
                  </p>
                  <p className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                    <Clock size={14} /> {t.hero.checkInLabel}: {CHECK_IN_WINDOW} ·{' '}
                    {t.hero.checkOutLabel}: {CHECK_OUT_WINDOW}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">{t.rooms.yourName}</label>
                    <input
                      required
                      type="text"
                      className="w-full p-2.5 text-sm rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                      placeholder="Owner Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase mb-1">{t.rooms.catName}</label>
                    <input
                      required
                      type="text"
                      className="w-full p-2.5 text-sm rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                      placeholder="Kitty Name"
                      value={formData.catName}
                      onChange={(e) => setFormData({ ...formData, catName: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase mb-1">{t.rooms.dates}</label>
                  <input
                    required
                    type="text"
                    className="w-full p-2.5 text-sm rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium"
                    placeholder="e.g. Oct 12 - Oct 20"
                    value={formData.dates}
                    onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase mb-1">{t.rooms.notes}</label>
                  <textarea
                    className="w-full p-2.5 text-sm rounded-xl border-2 border-gray-300 focus:border-cat-black outline-none font-medium h-20 resize-none"
                    placeholder={t.rooms.notesPlaceholder}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsBookingMode(false)}
                    className="flex-1 bg-gray-100 border-2 border-gray-300 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-200"
                  >
                    {t.rooms.back}
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] bg-cat-black text-white font-black py-3.5 rounded-xl hover:bg-cat-orange hover:text-cat-black border-2 border-cat-black transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    <span>{t.rooms.sendWhatsapp}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-cat-green/40 border-2 border-cat-black rounded-full flex items-center justify-center mx-auto mb-5">
                  <Check className="w-10 h-10 text-cat-black" />
                </div>
                <h4 className="text-2xl font-black mb-2">{t.rooms.requestSent}</h4>
                <p className="text-gray-600 mb-6">{t.rooms.redirectingBooking}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRoom(null);
                    setIsBookingMode(false);
                  }}
                  className="bg-cat-black text-white px-8 py-3 rounded-xl font-bold"
                >
                  {t.rooms.close}
                </button>
              </div>
            )}
          </>
        )}
      </Modal>
    </section>
  );
};

export default RoomShowcase;
