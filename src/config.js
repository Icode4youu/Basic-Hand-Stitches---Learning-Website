// Supabase project credentials — paste yours here.
//
// How to get them (free):
//   1. Go to https://supabase.com and create a project (e.g. "stitchquest")
//   2. Project Settings → API → copy the Project URL and the "anon public" key
//   3. Paste them below.
//
// To enable "Continue with Google":
//   1. Supabase dashboard → Authentication → Providers → Google → enable it
//   2. Follow Supabase's guide to create a Google OAuth Client ID/secret
//      and add the Supabase callback URL shown in that panel.
//   3. Authentication → URL Configuration → add your site URL
//      (e.g. http://127.0.0.1:5173 and your deployed domain) to
//      "Site URL" / "Redirect URLs".
export const SUPABASE_URL = 'https://fxplglqzhptixisebken.supabase.co'
export const SUPABASE_ANON_KEY = 'sb_publishable__O3lQlyfp4kCzM5NR0pjGA_kPMGlnZf'

export const supabaseConfigured =
  SUPABASE_URL.startsWith('https://') && !SUPABASE_ANON_KEY.startsWith('YOUR_')
