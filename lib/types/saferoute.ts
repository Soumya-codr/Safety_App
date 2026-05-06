export interface User {
  id: string
  email: string
  full_name: string | null
  phone_number: string | null
  avatar_url: string | null
  is_verified: boolean
  blood_type: string | null
  medical_conditions: string[] | null
  allergies: string[] | null
  medications: string[] | null
  created_at: string
}

export interface EmergencyContact {
  id: string
  user_id: string
  contact_name: string
  contact_phone: string
  relationship: string | null
  priority: number
  created_at: string
}

export interface Location {
  id: string
  user_id: string
  latitude: number
  longitude: number
  accuracy: number | null
  is_public: boolean
  created_at: string
  updated_at: string
}

export interface SOSEvent {
  id: string
  user_id: string
  latitude: number | null
  longitude: number | null
  address: string | null
  threat_type: string | null
  description: string | null
  is_active: boolean
  is_false_alarm: boolean
  response_status: string
  auto_triggered: boolean
  created_at: string
  resolved_at: string | null
  updated_at: string
}

export interface BuddyPair {
  id: string
  user_id_1: string
  user_id_2: string
  status: string // pending, active, inactive
  can_see_location: boolean
  receive_alerts: boolean
  created_at: string
  updated_at: string
}

export interface Incident {
  id: string
  reporter_id: string
  latitude: number
  longitude: number
  area_name: string | null
  incident_type: string
  severity_level: string
  description: string | null
  is_anonymous: boolean
  is_verified: boolean
  verification_count: number
  created_at: string
  updated_at: string
}

export interface CommunityAlert {
  id: string
  created_by: string
  latitude: number
  longitude: number
  radius_meters: number
  alert_type: string // danger_zone, safe_route, event_notice
  title: string
  description: string | null
  severity_level: string
  created_at: string
  expires_at: string | null
  updated_at: string
}

export interface ThreatScore {
  id: string
  location_latitude: number
  location_longitude: number
  threat_score: number
  incident_count: number
  last_incident_date: string | null
  area_name: string | null
  created_at: string
  updated_at: string
}

export interface HealthProfile {
  id: string
  user_id: string
  blood_type: string | null
  height_cm: number | null
  weight_kg: number | null
  medical_conditions: string[] | null
  allergies: string[] | null
  current_medications: string[] | null
  share_in_sos: boolean
  created_at: string
  updated_at: string
}

export interface VitalsLog {
  id: string
  user_id: string
  heart_rate: number | null
  blood_pressure_systolic: number | null
  blood_pressure_diastolic: number | null
  temperature_celsius: number | null
  stress_level: number | null
  recorded_at: string
}

export interface UserPreferences {
  id: string
  user_id: string
  enable_location_sharing: boolean
  enable_sos_notifications: boolean
  enable_buddy_alerts: boolean
  enable_community_alerts: boolean
  sos_cooldown_minutes: number
  location_update_frequency_seconds: number
  theme_mode: string
  language: string
  created_at: string
  updated_at: string
}
