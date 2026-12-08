import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="fixed inset-0 z-backdrop bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-modal bg-white border-4 border-cat-black rounded-3xl w-full max-w-lg overflow-hidden shadow-[10px_10px_0px_0px_#1a1a1a]">
        <div className="bg-cat-yellow border-b-4 border-cat-black px-5 py-4 flex justify-between items-center gap-4">
          <h3 className="text-xl md:text-2xl font-black uppercase text-cat-black">{title}</h3>
          <button
            type="button"
            onClick={onClose}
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
