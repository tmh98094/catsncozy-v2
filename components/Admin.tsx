import React, { useState, useEffect } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Cat, Testimonial, GalleryItem, RoomType, Tab } from '../types';
import {
  Trash2,
  Edit,
  Plus,
  X,
  LogOut,
  ArrowLeft,
  Download,
  Upload,
  Loader2,
  Cloud,
  CloudOff,
  HardDrive,
  Crop,
  Mail,
  Lock,
  AlertCircle,
  CheckCircle2,
  BedDouble,
} from 'lucide-react';
import { Modal } from './Modal';
import { isGitHubConfigured } from '../utils/dataManager';
import { isSupabaseConfigured } from '../utils/supabaseDataManager';
import { supabase } from '../utils/supabase';
import { withBase } from '../utils/assetUrl';
import { calculateAge } from '../utils/ageCalculator';
import ImageCropper from './ImageCropper';

export interface AdminSaveStatus {
  state: 'idle' | 'saving' | 'saved' | 'error';
  message?: string;
}

interface AdminProps {
  cats: Cat[];
  onUpdateCats: (nextCats: Cat[]) => Promise<void> | void;
  rooms: RoomType[];
  onUpdateRooms: (nextRooms: RoomType[]) => Promise<void> | void;
  testimonials: Testimonial[];
  onUpdateTestimonials: (nextTestimonials: Testimonial[]) => Promise<void> | void;
  aboutGallery: GalleryItem[];
  onUpdateAboutGallery: (nextGallery: GalleryItem[]) => Promise<void> | void;
  saveStatus: AdminSaveStatus;
  onClearSaveStatus: () => void;
  onBack: () => void;
}

const ASPECT_RATIOS = {
  cat: 4 / 3,
  room: 4 / 3,
  testimonial: 1,
  aboutGallery: 4 / 5,
};

const BREED_OPTIONS = [
  'Domestic Long Hair',
  'Domestic Short Hair',
  'British Short Hair',
  'British Long Hair',
  'Other',
];

interface CropperState {
  isOpen: boolean;
  imageSrc: string;
  aspectRatio: number;
  targetField: 'cat' | 'room' | 'testimonial' | 'aboutGallery';
  rawFile: File | null;
}

const Admin: React.FC<AdminProps> = ({
  cats,
  onUpdateCats,
  rooms,
  onUpdateRooms,
  testimonials,
  onUpdateTestimonials,
  aboutGallery,
  onUpdateAboutGallery,
  saveStatus,
  onClearSaveStatus,
  onBack,
}) => {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const isAuthenticated = Boolean(session);

  const [activeTab, setActiveTab] = useState<Tab>('cats');
  const [githubConnected, setGithubConnected] = useState<boolean | null>(null);
  const [supabaseConnected, setSupabaseConnected] = useState<boolean | null>(null);

  // Cat Form State
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Cat | null>(null);
  const [catForm, setCatForm] = useState<Partial<Cat>>({
    name: '',
    dateOfBirth: '',
    breed: '',
    gender: 'Male',
    image: '',
    images: [],
    personality: [],
  });
  const [catPersonalityInput, setCatPersonalityInput] = useState('');
  const [uploadingCatImage, setUploadingCatImage] = useState(false);
  const [breedSelection, setBreedSelection] = useState<string>('Domestic Short Hair');
  const [customBreed, setCustomBreed] = useState<string>('');

  // Room Form State
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomType | null>(null);
  const [roomForm, setRoomForm] = useState<Partial<RoomType>>({
    name: '',
    description: '',
    price: 70,
    priceUnit: 'per night',
    standardCount: 2,
    maxCount: 3,
    badge: '',
    highlights: [],
    images: [],
  });
  const [roomHighlightsInput, setRoomHighlightsInput] = useState('');
  const [roomImageUrlInput, setRoomImageUrlInput] = useState('');
  const [uploadingRoomImage, setUploadingRoomImage] = useState(false);

  // Testimonial Form State
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [testimonialForm, setTestimonialForm] = useState<Partial<Testimonial>>({
    name: '',
    role: '',
    feedback: '',
    image: '',
  });
  const [uploadingTestimonialImage, setUploadingTestimonialImage] = useState(false);

  // About Us Gallery Modal State
  const [isAboutGalleryModalOpen, setIsAboutGalleryModalOpen] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({ image: '', caption: '' });
  const [uploadingGalleryImage, setUploadingGalleryImage] = useState(false);

  // Image Cropper State
  const [cropperState, setCropperState] = useState<CropperState>({
    isOpen: false,
    imageSrc: '',
    aspectRatio: 1,
    targetField: 'cat',
    rawFile: null,
  });

  // Supabase Storage Upload Handler
  const uploadImage = async (file: File, setUploading: (val: boolean) => void): Promise<string | null> => {
    if (!file) return null;

    if (!supabase) {
      alert('Supabase is not configured. Please check your environment variables.');
      return null;
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return null;
    }

    if (file.size > 50 * 1024 * 1024) {
      alert('Image size must be less than 50MB');
      return null;
    }

    setUploading(true);

    try {
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(7);
      const fileExt = file.name.split('.').pop() || 'jpg';
      const fileName = `${timestamp}_${randomStr}.${fileExt}`;

      const { error } = await supabase.storage
        .from('gallery-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (error) {
        console.error('Supabase upload error:', error);
        alert('Upload failed: ' + error.message);
        return null;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from('gallery-images').getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      alert('Upload failed. Please check your Supabase connection.');
      console.error('Upload error:', error);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const openCropperForFile = (file: File, targetField: CropperState['targetField']) => {
    const reader = new FileReader();
    reader.onload = () => {
      setCropperState({
        isOpen: true,
        imageSrc: reader.result as string,
        aspectRatio: ASPECT_RATIOS[targetField],
        targetField,
        rawFile: file,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleCropComplete = async (croppedBlob: Blob) => {
    const { targetField } = cropperState;
    const croppedFile = new File([croppedBlob], 'cropped-image.jpg', { type: 'image/jpeg' });
    setCropperState((prev) => ({ ...prev, isOpen: false }));

    let url: string | null = null;

    switch (targetField) {
      case 'cat':
        url = await uploadImage(croppedFile, setUploadingCatImage);
        if (url) {
          setCatForm((prev) => {
            const existing = prev.images || [];
            return {
              ...prev,
              image: url,
              images: existing.includes(url!) ? existing : [url!, ...existing],
            };
          });
        }
        break;
      case 'room':
        url = await uploadImage(croppedFile, setUploadingRoomImage);
        if (url) {
          setRoomForm((prev) => ({
            ...prev,
            images: [...(prev.images || []), url!],
          }));
        }
        break;
      case 'testimonial':
        url = await uploadImage(croppedFile, setUploadingTestimonialImage);
        if (url) setTestimonialForm((prev) => ({ ...prev, image: url! }));
        break;
      case 'aboutGallery':
        url = await uploadImage(croppedFile, setUploadingGalleryImage);
        if (url) setGalleryForm((prev) => ({ ...prev, image: url! }));
        break;
    }
  };

  const handleCropCancel = () => {
    setCropperState({
      isOpen: false,
      imageSrc: '',
      aspectRatio: 1,
      targetField: 'cat',
      rawFile: null,
    });
  };

  const exportData = () => {
    const data = {
      cats,
      rooms,
      testimonials,
      aboutGallery,
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cats-and-cozy-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (Array.isArray(data.cats)) await onUpdateCats(data.cats);
        if (Array.isArray(data.rooms)) await onUpdateRooms(data.rooms);
        if (Array.isArray(data.testimonials)) await onUpdateTestimonials(data.testimonials);
        if (Array.isArray(data.aboutGallery)) await onUpdateAboutGallery(data.aboutGallery);
        alert('Data imported successfully!');
      } catch {
        alert('Error importing data. Please check the file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Track Supabase Auth session
  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      isGitHubConfigured().then(setGithubConnected);
      isSupabaseConfigured().then(setSupabaseConnected);
    }
  }, [isAuthenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!supabase) {
      setAuthError('Supabase is not configured in this build.');
      return;
    }

    setIsSigningIn(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setAuthError(error.message || 'Invalid email or password.');
        return;
      }

      setPassword('');
    } catch {
      setAuthError('Unable to reach Supabase Authentication. Please try again.');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    setSession(null);
    setPassword('');
  };

  // --- CAT CRUD ---
  const openCatModal = (cat?: Cat) => {
    if (cat) {
      setEditingCat(cat);
      setCatForm(cat);
      setCatPersonalityInput((cat.personality || []).join(', '));
      if (BREED_OPTIONS.includes(cat.breed)) {
        setBreedSelection(cat.breed);
        setCustomBreed('');
      } else {
        setBreedSelection('Other');
        setCustomBreed(cat.breed);
      }
    } else {
      setEditingCat(null);
      setCatForm({
        name: '',
        dateOfBirth: '',
        breed: '',
        gender: 'Male',
        image: '',
        images: [],
        personality: [],
      });
      setCatPersonalityInput('');
      setBreedSelection('Domestic Short Hair');
      setCustomBreed('');
    }
    setIsCatModalOpen(true);
  };

  const saveCat = async (e: React.FormEvent) => {
    e.preventDefault();
    const personalityArray = catPersonalityInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const finalBreed = breedSelection === 'Other' ? customBreed : breedSelection;

    const cleanImages = (catForm.images || []).filter(Boolean);
    const mainImage = (catForm.image || '').trim() || cleanImages[0] || '';
    const syncedImages =
      cleanImages.length === 0
        ? mainImage
          ? [mainImage]
          : []
        : mainImage && !cleanImages.includes(mainImage)
        ? [mainImage, ...cleanImages]
        : cleanImages;

    const newCatData: Cat = {
      id: editingCat ? editingCat.id : Date.now(),
      name: (catForm.name || '').trim(),
      dateOfBirth: catForm.dateOfBirth || '',
      breed: finalBreed || 'Domestic Short Hair',
      gender: catForm.gender === 'Female' ? 'Female' : 'Male',
      image: mainImage,
      images: syncedImages,
      personality: personalityArray,
    };

    const nextCats = editingCat
      ? cats.map((c) => (c.id === editingCat.id ? newCatData : c))
      : [...cats, newCatData];

    setIsCatModalOpen(false);
    await onUpdateCats(nextCats);
  };

  const deleteCat = async (id: number) => {
    if (confirm('Are you sure you want to delete this cat?')) {
      await onUpdateCats(cats.filter((c) => c.id !== id));
    }
  };

  // --- ROOM CRUD ---
  const openRoomModal = (room?: RoomType) => {
    setRoomImageUrlInput('');
    if (room) {
      setEditingRoom(room);
      setRoomForm({ ...room, images: [...(room.images || [])] });
      setRoomHighlightsInput((room.highlights || []).join(', '));
    } else {
      setEditingRoom(null);
      setRoomForm({
        name: '',
        description: '',
        price: 70,
        priceUnit: 'per night',
        standardCount: 2,
        maxCount: 3,
        badge: '',
        highlights: [],
        images: [],
      });
      setRoomHighlightsInput('');
    }
    setIsRoomModalOpen(true);
  };

  const addRoomImageUrl = () => {
    const trimmed = roomImageUrlInput.trim();
    if (!trimmed) return;
    setRoomForm((prev) => ({
      ...prev,
      images: [...(prev.images || []), trimmed],
    }));
    setRoomImageUrlInput('');
  };

  const setRoomCoverImage = (idx: number) => {
    setRoomForm((prev) => {
      const imgs = [...(prev.images || [])];
      if (idx <= 0 || idx >= imgs.length) return prev;
      const [chosen] = imgs.splice(idx, 1);
      return { ...prev, images: [chosen, ...imgs] };
    });
  };

  const saveRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    const standardCount = Math.max(1, Number(roomForm.standardCount) || 2);
    const maxCount = Math.max(standardCount, Number(roomForm.maxCount) || standardCount);
    const highlights = roomHighlightsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const images = (roomForm.images || []).filter(Boolean);

    const newRoomData: RoomType = {
      id: editingRoom ? editingRoom.id : Date.now(),
      name: (roomForm.name || '').trim(),
      description: (roomForm.description || '').trim(),
      price: Math.max(0, Number(roomForm.price) || 0),
      priceUnit: 'per night',
      standardCount,
      maxCount,
      capacity: `${standardCount} ${standardCount === 1 ? 'cat' : 'cats'}`,
      maxCapacity: `Max ${maxCount}`,
      badge: (roomForm.badge || '').trim(),
      highlights,
      images,
    };

    const nextRooms = editingRoom
      ? rooms.map((r) => (r.id === editingRoom.id ? newRoomData : r))
      : [...rooms, newRoomData];

    setIsRoomModalOpen(false);
    await onUpdateRooms(nextRooms);
  };

  const deleteRoom = async (id: number) => {
    if (confirm('Delete this room suite?')) {
      await onUpdateRooms(rooms.filter((r) => r.id !== id));
    }
  };

  // --- TESTIMONIAL CRUD ---
  const openTestimonialModal = (t?: Testimonial) => {
    if (t) {
      setEditingTestimonial(t);
      setTestimonialForm(t);
    } else {
      setEditingTestimonial(null);
      setTestimonialForm({ name: '', role: '', feedback: '', image: '' });
    }
    setIsTestimonialModalOpen(true);
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTData: Testimonial = {
      id: editingTestimonial ? editingTestimonial.id : Date.now(),
      name: (testimonialForm.name || '').trim(),
      role: (testimonialForm.role || '').trim(),
      feedback: (testimonialForm.feedback || '').trim(),
      image: testimonialForm.image || '',
    };

    const nextTestimonials = editingTestimonial
      ? testimonials.map((t) => (t.id === editingTestimonial.id ? newTData : t))
      : [...testimonials, newTData];

    setIsTestimonialModalOpen(false);
    await onUpdateTestimonials(nextTestimonials);
  };

  const deleteTestimonial = async (id: number) => {
    if (confirm('Delete this testimonial?')) {
      await onUpdateTestimonials(testimonials.filter((t) => t.id !== id));
    }
  };

  // --- ABOUT GALLERY CRUD ---
  const openAboutGalleryModal = (item?: GalleryItem) => {
    if (item) {
      setEditingGalleryItem(item);
      setGalleryForm(item);
    } else {
      setEditingGalleryItem(null);
      setGalleryForm({ image: '', caption: '' });
    }
    setIsAboutGalleryModalOpen(true);
  };

  const saveAboutGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: GalleryItem = {
      id: editingGalleryItem ? editingGalleryItem.id : Date.now(),
      image: (galleryForm.image || '').trim(),
      caption: galleryForm.caption || undefined,
    };

    const nextGallery = editingGalleryItem
      ? aboutGallery.map((item) => (item.id === editingGalleryItem.id ? newItem : item))
      : [...aboutGallery, newItem];

    setIsAboutGalleryModalOpen(false);
    await onUpdateAboutGallery(nextGallery);
  };

  const deleteAboutGalleryItem = async (id: number) => {
    if (confirm('Delete this image?')) {
      await onUpdateAboutGallery(aboutGallery.filter((item) => item.id !== id));
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-cat-black flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl w-full max-w-md border-4 border-cat-blue shadow-[8px_8px_0px_0px_#8CE4FF] text-center space-y-4">
          <Loader2 className="animate-spin mx-auto text-cat-black" size={32} />
          <p className="font-bold text-gray-700">Checking admin session...</p>
        </div>
      </div>
    );
  }

  if (!supabase) {
    return (
      <div className="min-h-screen bg-cat-black flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl w-full max-w-md border-4 border-cat-blue shadow-[8px_8px_0px_0px_#8CE4FF] space-y-4">
          <h2 className="text-3xl font-black text-center uppercase">Admin Login</h2>
          <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 text-sm text-amber-900 flex items-start gap-2.5">
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-600" />
            <span>
              Supabase is not configured in this build. Set <code className="font-mono font-bold">VITE_SUPABASE_URL</code> and{' '}
              <code className="font-mono font-bold">VITE_SUPABASE_ANON_KEY</code> to enable Admin login.
            </span>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="w-full text-center text-gray-500 hover:text-black font-bold text-sm pt-2"
          >
            Back to Website
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cat-black flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl w-full max-w-md border-4 border-cat-blue shadow-[8px_8px_0px_0px_#8CE4FF]">
          <h2 className="text-3xl font-black mb-6 text-center uppercase">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="bg-red-50 border-2 border-red-400 text-red-700 rounded-xl p-3 text-sm font-bold flex items-start gap-2">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}
            <div>
              <label className="block font-bold mb-1">Admin Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border-2 border-cat-black rounded-xl outline-none focus:border-cat-blue"
                  placeholder="admin@catsandcozy.com"
                />
              </div>
            </div>
            <div>
              <label className="block font-bold mb-1">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3 py-3 border-2 border-cat-black rounded-xl outline-none focus:border-cat-blue"
                  placeholder="Enter password..."
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isSigningIn}
              className="w-full bg-cat-black text-white font-bold py-3 rounded-xl hover:bg-gray-800 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {isSigningIn ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
            <p className="text-xs text-gray-500 text-center font-medium">
              Admin accounts are managed in Supabase Authentication.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="w-full text-center text-gray-500 hover:text-black font-bold text-sm"
            >
              Back to Website
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b-2 border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft />
            </button>
            <div>
              <h1 className="text-2xl font-black uppercase">Admin Dashboard</h1>
              <div className="flex items-center flex-wrap gap-3 mt-1">
                {session?.user?.email && (
                  <span className="text-xs font-bold bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full border border-gray-300">
                    {session.user.email}
                  </span>
                )}
                {supabaseConnected !== null && (
                  <div className="flex items-center gap-2">
                    {supabaseConnected ? (
                      <>
                        <Cloud size={14} className="text-green-500" />
                        <span className="text-xs font-bold text-green-600">Supabase Connected</span>
                      </>
                    ) : (
                      <>
                        <CloudOff size={14} className="text-gray-400" />
                        <span className="text-xs font-bold text-gray-500">Supabase Offline</span>
                      </>
                    )}
                  </div>
                )}
                {githubConnected !== null && !supabaseConnected && (
                  <div className="flex items-center gap-2">
                    {githubConnected ? (
                      <>
                        <Cloud size={14} className="text-blue-500" />
                        <span className="text-xs font-bold text-blue-600">GitHub Fallback</span>
                      </>
                    ) : (
                      <>
                        <HardDrive size={14} className="text-orange-500" />
                        <span className="text-xs font-bold text-orange-600">Local Storage Only</span>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportData}
              className="flex items-center gap-2 bg-cat-blue text-cat-black font-bold hover:bg-cat-yellow px-4 py-2 rounded-xl transition-colors"
              title="Export all data as JSON backup"
            >
              <Download size={20} />
              <span className="hidden md:inline">Export</span>
            </button>
            <label className="flex items-center gap-2 bg-cat-yellow text-cat-black font-bold hover:bg-cat-orange px-4 py-2 rounded-xl transition-colors cursor-pointer">
              <Upload size={20} />
              <span className="hidden md:inline">Import</span>
              <input type="file" accept=".json" onChange={importData} className="hidden" />
            </label>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-500 font-bold hover:bg-red-50 px-4 py-2 rounded-xl"
            >
              <LogOut size={20} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 md:gap-8 mt-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('cats')}
            className={`pb-4 px-4 font-bold border-b-4 transition-colors whitespace-nowrap ${
              activeTab === 'cats'
                ? 'border-cat-blue text-cat-black'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Manage Cats
          </button>
          <button
            onClick={() => setActiveTab('rooms')}
            className={`pb-4 px-4 font-bold border-b-4 transition-colors whitespace-nowrap ${
              activeTab === 'rooms'
                ? 'border-cat-red text-cat-black'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Manage Rooms
          </button>
          <button
            onClick={() => setActiveTab('testimonials')}
            className={`pb-4 px-4 font-bold border-b-4 transition-colors whitespace-nowrap ${
              activeTab === 'testimonials'
                ? 'border-cat-orange text-cat-black'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            Manage Testimonials
          </button>
          <button
            onClick={() => setActiveTab('galleries')}
            className={`pb-4 px-4 font-bold border-b-4 transition-colors whitespace-nowrap ${
              activeTab === 'galleries'
                ? 'border-cat-yellow text-cat-black'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            About Us Gallery
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Live Save Status Banner */}
        {saveStatus.state !== 'idle' && (
          <div
            className={`mb-6 p-4 rounded-2xl border-2 flex items-center justify-between gap-3 font-bold text-sm ${
              saveStatus.state === 'saving'
                ? 'bg-blue-50 border-blue-300 text-blue-800'
                : saveStatus.state === 'saved'
                ? 'bg-green-50 border-green-400 text-green-800'
                : 'bg-red-50 border-red-400 text-red-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {saveStatus.state === 'saving' && <Loader2 size={18} className="animate-spin shrink-0" />}
              {saveStatus.state === 'saved' && <CheckCircle2 size={18} className="shrink-0" />}
              {saveStatus.state === 'error' && <AlertCircle size={18} className="shrink-0" />}
              <span>{saveStatus.message}</span>
            </div>
            {saveStatus.state !== 'saving' && (
              <button
                type="button"
                onClick={onClearSaveStatus}
                className="p-1 rounded-lg hover:bg-black/5"
                aria-label="Dismiss status message"
              >
                <X size={16} />
              </button>
            )}
          </div>
        )}

        {/* --- CATS TAB --- */}
        {activeTab === 'cats' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black">Adoption Gallery</h2>
              <button
                onClick={() => openCatModal()}
                className="bg-cat-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cat-blue hover:text-black transition-colors"
              >
                <Plus /> Add Cat
              </button>
            </div>

            {cats.length === 0 ? (
              <div className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center space-y-3">
                <p className="text-lg font-black text-gray-800">No cats in Supabase yet</p>
                <p className="text-sm text-gray-500">
                  Click &ldquo;Add Cat&rdquo; above to create your first adoption listing.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cats.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white p-4 rounded-2xl border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="h-48 rounded-xl overflow-hidden mb-4 relative group bg-gray-100">
                      <img src={withBase(cat.image)} alt={cat.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button onClick={() => openCatModal(cat)} className="p-2 bg-white rounded-full hover:bg-cat-yellow">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => deleteCat(cat.id)} className="p-2 bg-white rounded-full text-red-500 hover:bg-red-50">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <h3 className="text-xl font-black">{cat.name}</h3>
                    <p className="text-gray-500 text-sm">
                      {cat.breed} • {calculateAge(cat.dateOfBirth, cat.age)}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {(cat.personality || []).map((p, i) => (
                        <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --- ROOMS TAB --- */}
        {activeTab === 'rooms' && (
          <div>
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
              <div>
                <h2 className="text-3xl font-black">Boarding Suites &amp; Rates</h2>
                <p className="text-gray-500 font-bold text-sm">
                  Adjust nightly room rates, capacities, descriptions, and suite photos
                </p>
              </div>
              <button
                onClick={() => openRoomModal()}
                className="bg-cat-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cat-red transition-colors"
              >
                <Plus /> Add Room
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="h-48 bg-gray-100 relative group">
                    {room.images?.[0] ? (
                      <img src={withBase(room.images[0])} alt={room.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-sm">
                        <BedDouble size={28} />
                      </div>
                    )}
                    {room.badge && (
                      <span className="absolute top-3 left-3 bg-cat-yellow text-cat-black text-xs font-black uppercase px-3 py-1 rounded-full border border-cat-black">
                        {room.badge}
                      </span>
                    )}
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button
                        onClick={() => openRoomModal(room)}
                        className="p-2 bg-white rounded-full shadow hover:bg-cat-yellow"
                        title="Edit room"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => deleteRoom(room.id)}
                        className="p-2 bg-white rounded-full shadow text-red-500 hover:bg-red-50"
                        title="Delete room"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xl font-black">{room.name}</h3>
                      <span className="text-2xl font-black text-cat-red">
                        RM{room.price}
                        <span className="text-xs text-gray-500 font-bold"> / night</span>
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{room.description}</p>
                    <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-500">
                      <span>
                        {room.standardCount} cats · Max {room.maxCount}
                      </span>
                      <span>{(room.images || []).length} {(room.images || []).length === 1 ? 'photo' : 'photos'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- TESTIMONIALS TAB --- */}
        {activeTab === 'testimonials' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black">Testimonials</h2>
              <button
                onClick={() => openTestimonialModal()}
                className="bg-cat-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cat-orange hover:text-black transition-colors"
              >
                <Plus /> Add Testimonial
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="bg-white p-6 rounded-2xl border-2 border-gray-200 relative group">
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openTestimonialModal(t)} className="p-2 bg-gray-100 rounded-full hover:bg-cat-yellow">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => deleteTestimonial(t.id)} className="p-2 bg-gray-100 rounded-full text-red-500 hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <img src={withBase(t.image)} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-gray-300" />
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{t.feedback}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- ABOUT US GALLERY TAB --- */}
        {activeTab === 'galleries' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-black">About Us Gallery</h2>
                <p className="text-gray-500 font-bold text-sm">Carousel gallery on homepage &amp; About page</p>
              </div>
              <button
                onClick={() => openAboutGalleryModal()}
                className="bg-cat-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cat-yellow hover:text-black transition-colors"
              >
                <Plus /> Add Image
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {aboutGallery.map((item) => (
                <div
                  key={item.id}
                  className="relative group bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-cat-black transition-colors"
                >
                  <div className="aspect-square">
                    <img src={withBase(item.image)} alt="About Us Gallery" className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button onClick={() => openAboutGalleryModal(item)} className="p-2 bg-white rounded-full hover:bg-cat-yellow">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => deleteAboutGalleryItem(item.id)} className="p-2 bg-white rounded-full text-red-500 hover:bg-red-50">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* --- CAT MODAL --- */}
      <Modal
        isOpen={isCatModalOpen}
        onClose={() => setIsCatModalOpen(false)}
        title={editingCat ? 'Edit Cat' : 'Add New Cat'}
      >
        <form onSubmit={saveCat} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Name</label>
              <input
                required
                value={catForm.name || ''}
                onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Date of Birth</label>
              <input
                required
                type="date"
                value={catForm.dateOfBirth || ''}
                onChange={(e) => setCatForm({ ...catForm, dateOfBirth: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
              />
              {catForm.dateOfBirth && (
                <p className="text-xs text-gray-500 mt-1">Age: {calculateAge(catForm.dateOfBirth)}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Breed</label>
              <select
                value={breedSelection}
                onChange={(e) => setBreedSelection(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl bg-white mb-2"
              >
                {BREED_OPTIONS.map((breed) => (
                  <option key={breed} value={breed}>
                    {breed}
                  </option>
                ))}
              </select>
              {breedSelection === 'Other' && (
                <input
                  required
                  value={customBreed}
                  onChange={(e) => setCustomBreed(e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl"
                  placeholder="Enter breed name..."
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Gender</label>
              <select
                value={catForm.gender || 'Male'}
                onChange={(e) => setCatForm({ ...catForm, gender: e.target.value as 'Male' | 'Female' })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Main Image</label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  value={catForm.image || ''}
                  onChange={(e) => setCatForm({ ...catForm, image: e.target.value })}
                  className="flex-1 p-3 border-2 border-gray-200 rounded-xl"
                  placeholder="Paste URL or upload below..."
                />
                {catForm.image && (
                  <button
                    type="button"
                    onClick={() => setCatForm({ ...catForm, image: '' })}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl border-2 border-gray-200"
                  >
                    Clear
                  </button>
                )}
              </div>

              <label className="block">
                <div
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                    uploadingCatImage ? 'border-cat-blue bg-blue-50' : 'border-gray-300 hover:border-cat-black hover:bg-gray-50'
                  }`}
                >
                  {uploadingCatImage ? (
                    <div className="flex items-center justify-center gap-2 text-cat-blue">
                      <Loader2 className="animate-spin" size={20} />
                      <span className="font-bold">Uploading...</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Crop size={24} className="text-gray-400" />
                      <span className="font-bold text-sm">Click to upload &amp; crop</span>
                      <span className="text-xs text-gray-500">4:3 landscape ratio</span>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingCatImage}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      openCropperForFile(file, 'cat');
                    }
                    e.target.value = '';
                  }}
                />
              </label>

              {catForm.image && (
                <div className="relative w-full h-48 rounded-xl overflow-hidden border-2 border-gray-200">
                  <img src={withBase(catForm.image)} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                    ✓ Ready
                  </div>
                </div>
              )}
            </div>

            {/* Batch Gallery Upload */}
            <div className="mt-6">
              <label className="block text-sm font-bold uppercase mb-2">Gallery Images (Batch Upload)</label>

              <div className="grid grid-cols-4 gap-2 mb-4">
                {catForm.images &&
                  catForm.images.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                      <img src={withBase(img)} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = catForm.images?.filter((_, i) => i !== idx) || [];
                          setCatForm({ ...catForm, images: newImages });
                        }}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCatForm({ ...catForm, image: img })}
                        className={`absolute bottom-0 inset-x-0 text-[10px] font-bold py-1 ${
                          catForm.image === img ? 'bg-cat-black text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        }`}
                      >
                        {catForm.image === img ? 'MAIN' : 'SET MAIN'}
                      </button>
                    </div>
                  ))}

                <label
                  className={`flex flex-col items-center justify-center aspect-square border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-cat-black hover:bg-gray-50 transition-colors ${
                    uploadingCatImage ? 'opacity-50 pointer-events-none' : ''
                  }`}
                >
                  <Upload size={20} className="text-gray-400 mb-1" />
                  <span className="text-[10px] uppercase font-bold text-gray-500">Add</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      if (!e.target.files?.length) return;
                      const files = Array.from(e.target.files);
                      setUploadingCatImage(true);

                      const newUrls: string[] = [];
                      for (const file of files) {
                        const url = await uploadImage(file, () => {});
                        if (url) newUrls.push(url);
                      }

                      setCatForm((prev) => {
                        const currentImages = prev.images || [];
                        const newMain = !prev.image && newUrls.length > 0 ? newUrls[0] : prev.image;
                        return {
                          ...prev,
                          image: newMain,
                          images: [...currentImages, ...newUrls],
                        };
                      });
                      setUploadingCatImage(false);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Personality (comma separated)</label>
            <input
              value={catPersonalityInput}
              onChange={(e) => setCatPersonalityInput(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
              placeholder="Playful, Calm, Sweet"
            />
          </div>
          <button className="w-full bg-cat-black text-white font-bold py-4 rounded-xl mt-4 hover:bg-gray-800">
            SAVE CAT
          </button>
        </form>
      </Modal>

      {/* --- ROOM MODAL --- */}
      <Modal
        isOpen={isRoomModalOpen}
        onClose={() => setIsRoomModalOpen(false)}
        title={editingRoom ? `Edit ${editingRoom.name}` : 'Add Boarding Suite'}
      >
        <form onSubmit={saveRoom} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Room Name</label>
              <input
                required
                value={roomForm.name || ''}
                onChange={(e) => setRoomForm({ ...roomForm, name: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
                placeholder="e.g. Standard Loft"
              />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase mb-1">Nightly Rate (RM)</label>
              <input
                required
                type="number"
                min={0}
                step={1}
                value={roomForm.price ?? 0}
                onChange={(e) => setRoomForm({ ...roomForm, price: Number(e.target.value) })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Standard Cats</label>
              <input
                required
                type="number"
                min={1}
                max={10}
                value={roomForm.standardCount ?? 2}
                onChange={(e) => setRoomForm({ ...roomForm, standardCount: Number(e.target.value) })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Max Cats</label>
              <input
                required
                type="number"
                min={1}
                max={10}
                value={roomForm.maxCount ?? 3}
                onChange={(e) => setRoomForm({ ...roomForm, maxCount: Number(e.target.value) })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase mb-1">Badge (Optional)</label>
              <input
                value={roomForm.badge || ''}
                onChange={(e) => setRoomForm({ ...roomForm, badge: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl"
                placeholder="Most Popular"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold uppercase mb-1">Description</label>
            <textarea
              required
              value={roomForm.description || ''}
              onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl h-24"
            />
          </div>

          <div>
            <label className="block text-sm font-bold uppercase mb-1">Highlights (comma separated)</label>
            <input
              value={roomHighlightsInput}
              onChange={(e) => setRoomHighlightsInput(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
              placeholder="Private glass suite, 24/7 live CCTV"
            />
          </div>

          <div>
            <label className="block text-sm font-bold uppercase mb-2">Room Photos</label>

            <div className="flex gap-2 mb-3">
              <input
                value={roomImageUrlInput}
                onChange={(e) => setRoomImageUrlInput(e.target.value)}
                className="flex-1 p-3 border-2 border-gray-200 rounded-xl text-sm"
                placeholder="Paste image URL (/images/... or https://...)"
              />
              <button
                type="button"
                onClick={addRoomImageUrl}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl border-2 border-gray-200 font-bold text-sm"
              >
                Add URL
              </button>
            </div>

            <label className="block mb-3">
              <div
                className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                  uploadingRoomImage ? 'border-cat-blue bg-blue-50' : 'border-gray-300 hover:border-cat-black hover:bg-gray-50'
                }`}
              >
                {uploadingRoomImage ? (
                  <div className="flex items-center justify-center gap-2 text-cat-blue">
                    <Loader2 className="animate-spin" size={20} />
                    <span className="font-bold">Uploading...</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-1.5">
                    <Crop size={22} className="text-gray-400" />
                    <span className="font-bold text-sm">Click to upload &amp; crop photo</span>
                    <span className="text-xs text-gray-500">4:3 landscape ratio</span>
                  </div>
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploadingRoomImage}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    openCropperForFile(file, 'room');
                  }
                  e.target.value = '';
                }}
              />
            </label>

            <div className="grid grid-cols-4 gap-2">
              {(roomForm.images || []).map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 group">
                  <img src={withBase(img)} alt={`Room photo ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      const nextImages = (roomForm.images || []).filter((_, i) => i !== idx);
                      setRoomForm({ ...roomForm, images: nextImages });
                    }}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoomCoverImage(idx)}
                    className={`absolute bottom-0 inset-x-0 text-[10px] font-bold py-1 ${
                      idx === 0 ? 'bg-cat-black text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {idx === 0 ? 'COVER' : 'SET COVER'}
                  </button>
                </div>
              ))}

              <label
                className={`flex flex-col items-center justify-center aspect-square border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-cat-black hover:bg-gray-50 transition-colors ${
                  uploadingRoomImage ? 'opacity-50 pointer-events-none' : ''
                }`}
              >
                <Upload size={20} className="text-gray-400 mb-1" />
                <span className="text-[10px] uppercase font-bold text-gray-500">Batch</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    if (!e.target.files?.length) return;
                    const files = Array.from(e.target.files);
                    setUploadingRoomImage(true);
                    const newUrls: string[] = [];
                    for (const file of files) {
                      const url = await uploadImage(file, () => {});
                      if (url) newUrls.push(url);
                    }
                    setRoomForm((prev) => ({
                      ...prev,
                      images: [...(prev.images || []), ...newUrls],
                    }));
                    setUploadingRoomImage(false);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
          </div>

          <button className="w-full bg-cat-black text-white font-bold py-4 rounded-xl mt-4 hover:bg-gray-800">
            SAVE ROOM
          </button>
        </form>
      </Modal>

      {/* --- TESTIMONIAL MODAL --- */}
      <Modal
        isOpen={isTestimonialModalOpen}
        onClose={() => setIsTestimonialModalOpen(false)}
        title={editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
      >
        <form onSubmit={saveTestimonial} className="space-y-4">
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Name</label>
            <input
              required
              value={testimonialForm.name || ''}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
            />
          </div>
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Role</label>
            <input
              required
              value={testimonialForm.role || ''}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl"
              placeholder="Cat Mom"
            />
          </div>
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Image</label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  value={testimonialForm.image || ''}
                  onChange={(e) => setTestimonialForm({ ...testimonialForm, image: e.target.value })}
                  className="flex-1 p-3 border-2 border-gray-200 rounded-xl"
                  placeholder="Paste URL or upload below..."
                />
                {testimonialForm.image && (
                  <button
                    type="button"
                    onClick={() => setTestimonialForm({ ...testimonialForm, image: '' })}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl border-2 border-gray-200"
                  >
                    Clear
                  </button>
                )}
              </div>

              <label className="block">
                <div
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                    uploadingTestimonialImage ? 'border-cat-blue bg-blue-50' : 'border-gray-300 hover:border-cat-black hover:bg-gray-50'
                  }`}
                >
                  {uploadingTestimonialImage ? (
                    <div className="flex items-center justify-center gap-2 text-cat-blue">
                      <Loader2 className="animate-spin" size={20} />
                      <span className="font-bold">Uploading...</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Crop size={24} className="text-gray-400" />
                      <span className="font-bold text-sm">Click to upload &amp; crop</span>
                      <span className="text-xs text-gray-500">1:1 square ratio</span>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingTestimonialImage}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      openCropperForFile(file, 'testimonial');
                    }
                    e.target.value = '';
                  }}
                />
              </label>

              {testimonialForm.image && (
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200 mx-auto">
                  <img src={withBase(testimonialForm.image)} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Feedback</label>
            <textarea
              required
              value={testimonialForm.feedback || ''}
              onChange={(e) => setTestimonialForm({ ...testimonialForm, feedback: e.target.value })}
              className="w-full p-3 border-2 border-gray-200 rounded-xl h-24"
            />
          </div>
          <button className="w-full bg-cat-black text-white font-bold py-4 rounded-xl mt-4 hover:bg-gray-800">
            SAVE TESTIMONIAL
          </button>
        </form>
      </Modal>

      {/* --- ABOUT GALLERY MODAL --- */}
      <Modal
        isOpen={isAboutGalleryModalOpen}
        onClose={() => setIsAboutGalleryModalOpen(false)}
        title={editingGalleryItem ? 'Edit Gallery Image' : 'Add Gallery Image'}
      >
        <form onSubmit={saveAboutGalleryItem} className="space-y-4">
          <div>
            <label className="block text-sm font-bold uppercase mb-1">Image</label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <input
                  value={galleryForm.image || ''}
                  onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                  className="flex-1 p-3 border-2 border-gray-200 rounded-xl"
                  placeholder="Paste URL or upload below..."
                />
                {galleryForm.image && (
                  <button
                    type="button"
                    onClick={() => setGalleryForm({ ...galleryForm, image: '' })}
                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl border-2 border-gray-200"
                  >
                    Clear
                  </button>
                )}
              </div>

              <label className="block">
                <div
                  className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-colors ${
                    uploadingGalleryImage ? 'border-cat-blue bg-blue-50' : 'border-gray-300 hover:border-cat-black hover:bg-gray-50'
                  }`}
                >
                  {uploadingGalleryImage ? (
                    <div className="flex items-center justify-center gap-2 text-cat-blue">
                      <Loader2 className="animate-spin" size={20} />
                      <span className="font-bold">Uploading...</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Crop size={24} className="text-gray-400" />
                      <span className="font-bold text-sm">Click to upload &amp; crop</span>
                      <span className="text-xs text-gray-500">4:5 portrait ratio</span>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingGalleryImage}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      openCropperForFile(file, 'aboutGallery');
                    }
                    e.target.value = '';
                  }}
                />
              </label>

              {galleryForm.image && (
                <div className="relative w-full h-48 rounded-xl overflow-hidden border-2 border-gray-200">
                  <img src={withBase(galleryForm.image)} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold uppercase mb-1">Caption (Optional)</label>
              <input
                value={galleryForm.caption || ''}
                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl outline-none focus:border-cat-black"
                placeholder="e.g. Our first cat - Bebe"
              />
            </div>
          </div>
          <button className="w-full bg-cat-black text-white font-bold py-4 rounded-xl mt-4 hover:bg-gray-800">
            SAVE IMAGE
          </button>
        </form>
      </Modal>

      {/* Image Cropper Overlay */}
      {cropperState.isOpen && (
        <ImageCropper
          imageSrc={cropperState.imageSrc}
          aspectRatio={cropperState.aspectRatio}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
        />
      )}
    </div>
  );
};

export default Admin;
