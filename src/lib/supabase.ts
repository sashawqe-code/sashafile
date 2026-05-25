import { createClient } from '@supabase/supabase-js';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseUrl = rawUrl.startsWith('http') ? rawUrl : 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy';

if (supabaseUrl === 'https://placeholder.supabase.co') {
  console.warn('⚠️ DIKKAT: .env.local dosyasina Supabase URL ve Key bilgileri girilmemis!');
}

// For client-side usage (public actions like uploading to storage with RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// For server-side usage (bypassing RLS or secure operations)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});
