import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import {
  fetchCurrentUser,
  Restaurant,
  signInWithEmail,
  signOut,
  signUpWithEmail,
  UserProfile,
} from '@/lib/auth'

interface AuthContextState {
  session: Session | null
  user: User | null
  profile: UserProfile | null
  restaurants: Restaurant[]
  selectedRestaurantId: string | null
  isLoading: boolean
  isSupabaseConfigured: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  selectRestaurant: (restaurantId: string) => void
}

const AuthContext = createContext<AuthContextState | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [restaurants, setRestaurants] = useState<Restaurant[]>([])
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSupabaseConfigured, setIsSupabaseConfigured] = useState(false)

  const hydrateProfile = useCallback(async () => {
    try {
      const currentUser = await fetchCurrentUser()
      setProfile(currentUser)
      setRestaurants(currentUser.restaurants)
      if (currentUser.restaurants.length > 0) {
        setSelectedRestaurantId(currentUser.restaurants[0].id)
      }
    } catch (error) {
      console.error('Unable to fetch profile', error)
    }
  }, [])

  useEffect(() => {
    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      setIsSupabaseConfigured(false)
      setIsLoading(false)
      return
    }

    setIsSupabaseConfigured(true)

    const init = async () => {
      setIsLoading(true)
      const {
        data: { session },
      } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)

      if (session) {
        await hydrateProfile()
      }

      setIsLoading(false)
    }

    init()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession)
      setUser(newSession?.user ?? null)

      if (newSession) {
        await hydrateProfile()
      } else {
        setProfile(null)
        setRestaurants([])
        setSelectedRestaurantId(null)
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [hydrateProfile])

  const login = useCallback(async (email: string, password: string) => {
    const { error } = await signInWithEmail(email, password)
    if (error) throw error
    await hydrateProfile()
  }, [hydrateProfile])

  const signup = useCallback(async (email: string, password: string) => {
    const { error } = await signUpWithEmail(email, password)
    if (error) throw error
    await hydrateProfile()
  }, [hydrateProfile])

  const logout = useCallback(async () => {
    await signOut()
    setProfile(null)
    setRestaurants([])
    setSelectedRestaurantId(null)
  }, [])

  const selectRestaurant = useCallback((restaurantId: string) => {
    setSelectedRestaurantId(restaurantId)
  }, [])

  const value = useMemo<AuthContextState>(
    () => ({
      session,
      user,
      profile,
      restaurants,
      selectedRestaurantId,
      isLoading,
      isSupabaseConfigured,
      login,
      signup,
      logout,
      selectRestaurant,
    }),
    [
      session,
      user,
      profile,
      restaurants,
      selectedRestaurantId,
      isLoading,
      isSupabaseConfigured,
      login,
      signup,
      logout,
      selectRestaurant,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
