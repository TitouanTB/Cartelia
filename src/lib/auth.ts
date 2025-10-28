import { AuthError, Session, User } from '@supabase/supabase-js'
import { supabase } from './supabase'
import { api } from './api'

export type AuthResponse = {
  user: User | null
  session: Session | null
  error: AuthError | null
}

export async function signInWithEmail(email: string, password: string): Promise<AuthResponse> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { user: data.user, session: data.session, error }
}

export async function signUpWithEmail(email: string, password: string): Promise<AuthResponse> {
  const { data, error } = await supabase.auth.signUp({ email, password })
  return { user: data.user, session: data.session, error }
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut()
}

export type Restaurant = {
  id: string
  name: string
  logoUrl?: string
  primaryColor?: string
}

export type UserProfile = {
  id: string
  email: string
  firstName?: string
  lastName?: string
  restaurants: Restaurant[]
  onboardingCompleted?: boolean
}

export async function fetchCurrentUser(): Promise<UserProfile> {
  return api.get<UserProfile>('/auth/me')
}
