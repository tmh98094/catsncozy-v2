import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import gsap from 'gsap';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Run pop-in animation strictly when isOpen changes, never on parent re-renders
  useEffect(() => {
    if (!isOpen) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && overlayRef.current && contentRef.current) {
      gsap.set(overlayRef.current, { autoAlpha: 0 });
      gsap.set(contentRef.current, { scale: 0.85, autoAlpha: 0, y: 40 });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { autoAlpha: 1, duration: 0.25 }).to(
        contentRef.current,
        {
          scale: 1,
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          ease: 'back.out(1.6)',
          clearProps: 'transform',
        },
        '-=0.1'
      );
    }
  }, [isOpen]);

  // Escape key handler using stable ref
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        ref={overlayRef}
        className="fixed inset-0 z-backdrop bg-black/60 backdrop-blur-sm"
        onClick={() => onCloseRef.current()}
      />
      <div
        ref={contentRef}
        className="relative z-modal bg-white border-4 border-cat-black rounded-3xl w-full max-w-lg overflow-hidden shadow-[10px_10px_0px_0px_#1a1a1a]"
      >
        <div className="bg-cat-yellow border-b-4 border-cat-black px-5 py-4 flex justify-between items-center gap-4">
          <h3 className="text-xl md:text-2xl font-black uppercase text-cat-black">{title}</h3>
          <button
            type="button"
            onClick={() => onCloseRef.current()}
            aria-label="Close modal"
            className="p-1.5 rounded-full hover:bg-black/10 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-4 md:p-6 max-h-[80vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};
