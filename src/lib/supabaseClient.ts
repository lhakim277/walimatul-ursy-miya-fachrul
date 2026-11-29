import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type AttendanceStatus =
  | "Hadir"
  | "Belum pasti"
  | "Tidak dapat hadir";

export interface WishRow {
  id: string;
  name: string;
  attendance: AttendanceStatus | string;
  message: string;
  created_at?: string;
}

export interface NewWishInsert {
  name: string;
  attendance: AttendanceStatus | string;
  message: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey && /^https?:\/\//i.test(supabaseUrl)
    ? createClient(supabaseUrl, supabaseKey)
    : null;

export function getSupabaseClient(): SupabaseClient | null {
  return supabase;
}
