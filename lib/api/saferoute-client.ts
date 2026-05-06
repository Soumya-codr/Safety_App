import { createClient } from '@/lib/supabase/client'
import {
  User,
  EmergencyContact,
  SOSEvent,
  BuddyPair,
  Incident,
  HealthProfile,
  Location,
} from '@/lib/types/saferoute'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || ''

export const safeRouteAPI = {
  // Auth
  async register(email: string, password: string, full_name: string) {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name,
          },
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || 
            `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
        },
      })
      
      if (error) {
        return { error: error.message }
      }
      
      console.log('[v0] Registration successful:', data.user.email)
      return { user: data.user }
    } catch (err) {
      console.error('[v0] Registration error:', err)
      return { error: 'Registration failed. Please try again.' }
    }
  },

  async login(email: string, password: string) {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      
      if (error) {
        return { error: error.message }
      }
      
      console.log('[v0] Login successful:', data.user.email)
      return { user: data.user }
    } catch (err) {
      console.error('[v0] Login error:', err)
      return { error: 'Login failed. Please try again.' }
    }
  },

  async logout() {
    const supabase = createClient()
    return await supabase.auth.signOut()
  },

  async getCurrentUser() {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return user
  },

  // SOS Events
  async createSOS(data: {
    latitude: number
    longitude: number
    address?: string
    threat_type: string
    description?: string
    auto_triggered?: boolean
  }) {
    const res = await fetch(`${API_BASE}/api/sos/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  // Locations
  async updateLocation(data: {
    latitude: number
    longitude: number
    accuracy?: number
    is_public?: boolean
  }) {
    const res = await fetch(`${API_BASE}/api/locations/update`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  // Emergency Contacts
  async createEmergencyContact(data: {
    contact_name: string
    contact_phone: string
    relationship?: string
    priority?: number
  }) {
    const res = await fetch(`${API_BASE}/api/emergency-contacts/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  async getEmergencyContacts() {
    const res = await fetch(`${API_BASE}/api/emergency-contacts/list`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  async deleteEmergencyContact(id: string) {
    const res = await fetch(`${API_BASE}/api/emergency-contacts/list?id=${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  // Buddy System
  async requestBuddy(data: {
    buddy_user_id: string
    can_see_location?: boolean
    receive_alerts?: boolean
  }) {
    const res = await fetch(`${API_BASE}/api/buddy/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  async getBuddies() {
    const res = await fetch(`${API_BASE}/api/buddy/list`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  async updateBuddyStatus(buddy_id: string, action: 'accept' | 'reject' | 'remove') {
    const res = await fetch(`${API_BASE}/api/buddy/list`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ buddy_id, action }),
    })
    return res.json()
  },

  // Incidents
  async reportIncident(data: {
    latitude: number
    longitude: number
    area_name?: string
    incident_type: string
    severity_level?: string
    description?: string
    is_anonymous?: boolean
  }) {
    const res = await fetch(`${API_BASE}/api/incidents/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  async getNearbyIncidents(data: {
    latitude: number
    longitude: number
    radius?: number
    limit?: number
  }) {
    const params = new URLSearchParams({
      latitude: data.latitude.toString(),
      longitude: data.longitude.toString(),
      radius: (data.radius || 5000).toString(),
      limit: (data.limit || 50).toString(),
    })

    const res = await fetch(`${API_BASE}/api/incidents/list?${params}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  async verifyIncident(incident_id: string) {
    const res = await fetch(`${API_BASE}/api/incidents/list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ incident_id }),
    })
    return res.json()
  },

  // Threat Scores
  async getThreatScores(data: {
    latitude: number
    longitude: number
    radius?: number
  }) {
    const params = new URLSearchParams({
      latitude: data.latitude.toString(),
      longitude: data.longitude.toString(),
      radius: (data.radius || 5000).toString(),
    })

    const res = await fetch(`${API_BASE}/api/threat-scores/get?${params}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  // Health Profiles
  async getHealthProfile() {
    const res = await fetch(`${API_BASE}/api/health/profile`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
    return res.json()
  },

  async updateHealthProfile(data: {
    blood_type?: string
    height_cm?: number
    weight_kg?: number
    medical_conditions?: string[]
    allergies?: string[]
    current_medications?: string[]
    share_in_sos?: boolean
  }) {
    const res = await fetch(`${API_BASE}/api/health/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },

  // Direct Supabase queries for real-time features
  async subscribeToUserLocation(userId: string, callback: (location: Location) => void) {
    const supabase = createClient()
    return supabase
      .from(`user_locations:user_id=eq.${userId}`)
      .on('*', (payload) => {
        callback(payload.new as Location)
      })
      .subscribe()
  },

  async subscribeToSOSEvents(userId: string, callback: (event: SOSEvent) => void) {
    const supabase = createClient()
    return supabase
      .from(`sos_events:user_id=eq.${userId}`)
      .on('*', (payload) => {
        callback(payload.new as SOSEvent)
      })
      .subscribe()
  },
}
