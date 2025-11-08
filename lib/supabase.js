
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://juwmoeojbbeepgpjohff.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY


if (!supabaseKey) {
  console.error('Supabase key is missing. Check your .env.local file');
}

export const supabase = createClient(supabaseUrl, supabaseKey)