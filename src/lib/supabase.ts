import { createClient } from "@supabase/supabase-js";

const url: string = import.meta.env.VITE_SUPABASE_URL ?? "";
const key: string = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

// "your_..." is the placeholder text from .env.example.
export const isSupabaseConfigured =
  url.startsWith("http") && key !== "" && !key.startsWith("your_");

// createClient throws on an empty URL, which would take down the whole site.
// The placeholders keep it running; check isSupabaseConfigured before using it.
export const supabase = createClient(
  isSupabaseConfigured ? url : "http://localhost",
  isSupabaseConfigured ? key : "not-configured"
);
