import { createClient } from "@supabase/supabase-js";

// Make sure to add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "placeholder";

export const supabase = createClient(supabaseUrl, supabaseKey);
