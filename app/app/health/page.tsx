'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { safeRouteAPI } from '@/lib/api/saferoute-client'
import { Heart, Save } from 'lucide-react'
import type { HealthProfile } from '@/lib/types/saferoute'

export default function HealthPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<HealthProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    blood_type: '',
    height_cm: '',
    weight_kg: '',
    medical_conditions: '',
    allergies: '',
    current_medications: '',
    share_in_sos: true,
  })

  useEffect(() => {
    loadHealthProfile()
  }, [])

  const loadHealthProfile = async () => {
    try {
      const result = await safeRouteAPI.getHealthProfile()
      if (result.profile) {
        setProfile(result.profile)
        setFormData({
          blood_type: result.profile.blood_type || '',
          height_cm: result.profile.height_cm?.toString() || '',
          weight_kg: result.profile.weight_kg?.toString() || '',
          medical_conditions: (result.profile.medical_conditions || []).join(', '),
          allergies: (result.profile.allergies || []).join(', '),
          current_medications: (result.profile.current_medications || []).join(', '),
          share_in_sos: result.profile.share_in_sos || true,
        })
      }
    } catch (err) {
      console.error('Failed to load health profile:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    setSaving(true)
    try {
      const result = await safeRouteAPI.updateHealthProfile({
        blood_type: formData.blood_type || undefined,
        height_cm: formData.height_cm ? parseFloat(formData.height_cm) : undefined,
        weight_kg: formData.weight_kg ? parseFloat(formData.weight_kg) : undefined,
        medical_conditions: formData.medical_conditions
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
        allergies: formData.allergies
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
        current_medications: formData.current_medications
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
        share_in_sos: formData.share_in_sos,
      })

      if (result.error) {
        alert(`Error: ${result.error}`)
      } else {
        alert('Health profile saved successfully!')
        loadHealthProfile()
      }
    } catch (err) {
      alert('Failed to save health profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 to-red-600 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Health Profile</h1>
          <p className="text-sm opacity-90">Share medical info in emergencies</p>
        </div>
        <button
          onClick={() => router.back()}
          className="text-2xl"
        >
          ←
        </button>
      </div>

      <div className="p-4 space-y-4 max-w-md mx-auto">
        <Card>
          <CardContent className="p-4 space-y-4">
            {/* Blood Type */}
            <div>
              <label className="text-sm font-medium flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                Blood Type
              </label>
              <select
                value={formData.blood_type}
                onChange={(e) => setFormData({ ...formData, blood_type: e.target.value })}
                className="w-full px-3 py-2 border rounded-md mt-1"
              >
                <option value="">Select blood type</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            {/* Height */}
            <div>
              <label className="text-sm font-medium">Height (cm)</label>
              <Input
                type="number"
                value={formData.height_cm}
                onChange={(e) => setFormData({ ...formData, height_cm: e.target.value })}
                placeholder="170"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="text-sm font-medium">Weight (kg)</label>
              <Input
                type="number"
                value={formData.weight_kg}
                onChange={(e) => setFormData({ ...formData, weight_kg: e.target.value })}
                placeholder="70"
              />
            </div>

            {/* Medical Conditions */}
            <div>
              <label className="text-sm font-medium">Medical Conditions</label>
              <textarea
                value={formData.medical_conditions}
                onChange={(e) => setFormData({ ...formData, medical_conditions: e.target.value })}
                placeholder="Diabetes, Asthma (comma-separated)"
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={2}
              />
            </div>

            {/* Allergies */}
            <div>
              <label className="text-sm font-medium">Allergies</label>
              <textarea
                value={formData.allergies}
                onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                placeholder="Peanuts, Penicillin (comma-separated)"
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={2}
              />
            </div>

            {/* Medications */}
            <div>
              <label className="text-sm font-medium">Current Medications</label>
              <textarea
                value={formData.current_medications}
                onChange={(e) => setFormData({ ...formData, current_medications: e.target.value })}
                placeholder="Insulin, Albuterol (comma-separated)"
                className="w-full px-3 py-2 border rounded-md text-sm"
                rows={2}
              />
            </div>

            {/* Share in SOS */}
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.share_in_sos}
                onChange={(e) => setFormData({ ...formData, share_in_sos: e.target.checked })}
                className="mr-2"
              />
              <label className="text-sm">Share this info in SOS alerts</label>
            </div>

            {/* Save Button */}
            <Button
              onClick={handleSaveProfile}
              disabled={saving}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Profile'}
            </Button>
          </CardContent>
        </Card>

        {/* Info */}
        <Card className="bg-blue-50">
          <CardContent className="p-4 text-sm">
            <p className="font-semibold mb-2">Why add health info?</p>
            <ul className="space-y-1 text-xs">
              <li>✓ Emergency responders get critical medical info</li>
              <li>✓ Helps your buddies provide proper assistance</li>
              <li>✓ All info is encrypted and private</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
