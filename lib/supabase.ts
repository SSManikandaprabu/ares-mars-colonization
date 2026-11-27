import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// If valid credentials are provided, use official client;
// Otherwise gracefully store in localStorage with full manifest mock persistence.
export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export interface ReservationPayload {
  id?: string;
  name: string;
  email: string;
  site: string;
  seat_class: string;
  seat_number?: string;
  launch_window?: string;
  created_at?: string;
}

const LOCAL_STORAGE_KEY = 'ares_manifest_reservations';
const BASE_RESERVED_COUNT = 2847;

export async function submitReservation(data: Omit<ReservationPayload, 'id' | 'created_at' | 'seat_number' | 'launch_window'>) {
  const generatedId = `ARES-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const seatLetters = ['A', 'B', 'C', 'D'];
  const seatNumber = `${Math.floor(12 + Math.random() * 32)}${seatLetters[Math.floor(Math.random() * seatLetters.length)]}`;
  const launchWindow = 'OCT 2028 // TMI-04';
  const createdAt = new Date().toISOString();

  const record: ReservationPayload = {
    ...data,
    id: generatedId,
    seat_number: seatNumber,
    launch_window: launchWindow,
    created_at: createdAt,
  };

  if (supabase) {
    try {
      const { data: inserted, error } = await supabase
        .from('reservations')
        .insert([record])
        .select()
        .single();

      if (!error && inserted) {
        return { success: true, data: inserted as ReservationPayload };
      }
    } catch (e) {
      console.warn('Supabase insert failed, falling back to local storage record:', e);
    }
  }

  // Resilient fallback storage
  try {
    if (typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
      existing.unshift(record);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing));
    }
  } catch (err) {
    console.error('Local storage write failed:', err);
  }

  return { success: true, data: record };
}

export function getManifestCount(): number {
  if (typeof window === 'undefined') return BASE_RESERVED_COUNT;
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    return BASE_RESERVED_COUNT + existing.length;
  } catch {
    return BASE_RESERVED_COUNT;
  }
}
