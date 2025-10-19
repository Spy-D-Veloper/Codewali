import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if Supabase config is properly set
if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Supabase configuration error!");
  console.error("Please configure your Supabase credentials in the .env file");
  console.error("Required variables:");
  console.error("  - VITE_SUPABASE_URL");
  console.error("  - VITE_SUPABASE_ANON_KEY");
  console.error("See VERCEL_DEPLOY.md for setup instructions");
}

// Initialize Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});

export default supabase;
