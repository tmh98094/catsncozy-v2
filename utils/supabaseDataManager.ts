import { supabase, TABLES, TableName } from './supabase';
import { Cat, Testimonial, GalleryItem, RoomType } from '../types';

type DataTypeMap = {
  cats: Cat[];
  rooms: RoomType[];
  testimonials: Testimonial[];
  about_gallery: GalleryItem[];
};

export interface SaveResult {
  ok: boolean;
  error?: string;
}

function mapCatFromDb(row: any): Cat {
  const image = row?.image || '';
  const images =
    Array.isArray(row?.images) && row.images.length > 0
      ? row.images.filter(Boolean)
      : image
      ? [image]
      : [];
  const personality = Array.isArray(row?.personality)
    ? row.personality.filter(Boolean)
    : [];

  return {
    id: Number(row.id),
    name: row.name || '',
    dateOfBirth: row.dateofbirth ?? row.dateOfBirth ?? '',
    breed: row.breed || '',
    gender: row.gender === 'Female' ? 'Female' : 'Male',
    image: image || images[0] || '',
    images,
    personality,
  };
}

function mapCatToDb(cat: Cat) {
  const images =
    Array.isArray(cat.images) && cat.images.length > 0
      ? cat.images.filter(Boolean)
      : cat.image
      ? [cat.image]
      : [];

  return {
    id: cat.id,
    name: cat.name,
    dateofbirth: cat.dateOfBirth || '',
    breed: cat.breed || '',
    gender: cat.gender,
    image: cat.image || images[0] || '',
    images,
    personality: Array.isArray(cat.personality) ? cat.personality : [],
  };
}

function mapRoomFromDb(row: any): RoomType {
  const standardCount = Number(row?.standard_count ?? row?.standardCount) || 2;
  const maxCount = Math.max(standardCount, Number(row?.max_count ?? row?.maxCount) || 3);
  const images = Array.isArray(row?.images) ? row.images.filter(Boolean) : [];
  const highlights = Array.isArray(row?.highlights) ? row.highlights.filter(Boolean) : [];

  return {
    id: Number(row.id),
    name: row.name || '',
    description: row.description || '',
    price: Number(row.price) || 0,
    priceUnit: row.price_unit || row.priceUnit || 'per night',
    capacity: row.capacity || `${standardCount} cats`,
    maxCapacity: row.max_capacity || row.maxCapacity || `Max ${maxCount}`,
    standardCount,
    maxCount,
    badge: row.badge || '',
    highlights,
    images,
  };
}

function mapRoomToDb(room: RoomType) {
  const standardCount = Math.max(1, Number(room.standardCount) || 2);
  const maxCount = Math.max(standardCount, Number(room.maxCount) || standardCount);
  const images = Array.isArray(room.images) ? room.images.filter(Boolean) : [];
  const highlights = Array.isArray(room.highlights) ? room.highlights.filter(Boolean) : [];

  return {
    id: room.id,
    name: room.name,
    description: room.description || '',
    price: Number(room.price) || 0,
    price_unit: room.priceUnit || 'per night',
    capacity: room.capacity || `${standardCount} cats`,
    max_capacity: room.maxCapacity || `Max ${maxCount}`,
    standard_count: standardCount,
    max_count: maxCount,
    badge: room.badge || '',
    highlights,
    images,
  };
}

function mapTestimonialToDb(t: Testimonial) {
  return {
    id: t.id,
    name: t.name,
    role: t.role,
    feedback: t.feedback,
    image: t.image || '',
  };
}

function mapGalleryToDb(g: GalleryItem) {
  return {
    id: g.id,
    image: g.image || '',
    caption: g.caption ?? null,
  };
}

function mapRowsFromDb<T extends TableName>(tableName: T, rows: any[]): DataTypeMap[T] {
  if (tableName === 'cats') {
    return rows.map(mapCatFromDb) as DataTypeMap[T];
  }
  if (tableName === 'rooms') {
    return rows.map(mapRoomFromDb) as DataTypeMap[T];
  }
  return rows as DataTypeMap[T];
}

function mapRowsToDb<T extends TableName>(tableName: T, data: DataTypeMap[T]): Record<string, any>[] {
  if (tableName === 'cats') {
    return (data as Cat[]).map(mapCatToDb);
  }
  if (tableName === 'rooms') {
    return (data as RoomType[]).map(mapRoomToDb);
  }
  if (tableName === 'testimonials') {
    return (data as Testimonial[]).map(mapTestimonialToDb);
  }
  return (data as GalleryItem[]).map(mapGalleryToDb);
}

/**
 * Load data from Supabase with localStorage / static fallback
 */
export async function loadSupabaseData<T extends TableName>(
  tableName: T,
  fallbackData: DataTypeMap[T]
): Promise<DataTypeMap[T]> {
  try {
    if (!supabase) {
      return getFallbackData(tableName, fallbackData);
    }

    const { data, error } = await supabase
      .from(TABLES[tableName])
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.error(`Error loading ${tableName}:`, error);
      return getFallbackData(tableName, fallbackData);
    }

    const mapped = mapRowsFromDb(tableName, data || []);

    // For cats, respect an empty live table instead of mixing in dummy demo cats.
    if (tableName === 'cats') {
      localStorage.setItem(tableName, JSON.stringify(mapped));
      return mapped;
    }

    if (mapped.length > 0) {
      localStorage.setItem(tableName, JSON.stringify(mapped));
      return mapped;
    }

    return getFallbackData(tableName, fallbackData);
  } catch (error) {
    console.error(`Error connecting to Supabase for ${tableName}:`, error);
    return getFallbackData(tableName, fallbackData);
  }
}

/**
 * Save data to Supabase non-destructively: upsert first, then prune removed IDs.
 */
export async function saveSupabaseData<T extends TableName>(
  tableName: T,
  data: DataTypeMap[T]
): Promise<SaveResult> {
  try {
    localStorage.setItem(tableName, JSON.stringify(data));

    if (!supabase) {
      return { ok: true };
    }

    const table = TABLES[tableName];
    const payload = mapRowsToDb(tableName, data);

    if (payload.length > 0) {
      const { error: upsertError } = await supabase
        .from(table)
        .upsert(payload, { onConflict: 'id' });

      if (upsertError) {
        console.error(`Error saving ${tableName}:`, upsertError);
        return { ok: false, error: upsertError.message };
      }
    }

    const { data: existingRows, error: selectError } = await supabase
      .from(table)
      .select('id');

    if (selectError) {
      console.error(`Error reading IDs for ${tableName}:`, selectError);
      return { ok: false, error: selectError.message };
    }

    const keepIds = new Set(payload.map((item) => Number(item.id)));
    const removedIds = (existingRows || [])
      .map((row: any) => Number(row.id))
      .filter((id) => !keepIds.has(id));

    if (removedIds.length > 0) {
      const { error: deleteError } = await supabase
        .from(table)
        .delete()
        .in('id', removedIds);

      if (deleteError) {
        console.error(`Error pruning ${tableName}:`, deleteError);
        return { ok: false, error: deleteError.message };
      }
    }

    return { ok: true };
  } catch (error: any) {
    const message = error?.message || `Error saving ${tableName} to Supabase`;
    console.error(`Error saving ${tableName} to Supabase:`, error);
    return { ok: false, error: message };
  }
}

/**
 * Get fallback data from localStorage or provided fallback
 */
function getFallbackData<T extends TableName>(
  tableName: T,
  fallbackData: DataTypeMap[T]
): DataTypeMap[T] {
  const localData = localStorage.getItem(tableName);
  if (localData) {
    try {
      return JSON.parse(localData);
    } catch (error) {
      console.error(`Error parsing ${tableName} from localStorage:`, error);
    }
  }
  return fallbackData;
}

/**
 * Load all data at once
 */
export async function loadAllSupabaseData(fallbackData: {
  cats: Cat[];
  rooms: RoomType[];
  testimonials: Testimonial[];
  about_gallery: GalleryItem[];
}): Promise<{
  cats: Cat[];
  rooms: RoomType[];
  testimonials: Testimonial[];
  about_gallery: GalleryItem[];
}> {
  const [cats, rooms, testimonials, about_gallery] = await Promise.all([
    loadSupabaseData('cats', fallbackData.cats),
    loadSupabaseData('rooms', fallbackData.rooms),
    loadSupabaseData('testimonials', fallbackData.testimonials),
    loadSupabaseData('about_gallery', fallbackData.about_gallery),
  ]);

  return { cats, rooms, testimonials, about_gallery };
}

/**
 * Check if Supabase is configured and working
 */
export async function isSupabaseConfigured(): Promise<boolean> {
  if (!supabase) {
    return false;
  }
  try {
    const { error } = await supabase.from('cats').select('count', { count: 'exact', head: true });
    return !error;
  } catch {
    return false;
  }
}
