import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables are not set. Authentication will be disabled until they are provided.')
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')

export type AuthSession = Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session']
export type AuthUser = Awaited<ReturnType<typeof supabase.auth.getUser>>['data']['user']
