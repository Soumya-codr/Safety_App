'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { safeRouteAPI } from '@/lib/api/saferoute-client'
import { MapPin, AlertTriangle, Plus, CheckCircle } from 'lucide-react'
import type { Incident } from '@/lib/types/saferoute'

export default function IncidentsPage() {
  const router = useRouter()
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [loading, setLoading] = useState(true)
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    incident_type: 'harassment',
    severity_level: 'medium',
    description: '',
    is_anonymous: true,
  })

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        loadIncidents(position.coords.latitude, position.coords.longitude)
      })
    }
  }, [])

  const loadIncidents = async (latitude: number, longitude: number) => {
    try {
      const result = await safeRouteAPI.getNearbyIncidents({
        latitude,
        longitude,
        radius: 5000,
        limit: 20,
      })

      if (result.incidents) {
        setIncidents(result.incidents)
      }
    } catch (err) {
      console.error('Failed to load incidents:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReportIncident = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!location) {
      alert('Waiting for location...')
      return
    }

    try {
      const result = await safeRouteAPI.reportIncident({
        latitude: location.latitude,
        longitude: location.longitude,
        incident_type: formData.incident_type,
        severity_level: formData.severity_level,
        description: formData.description,
        is_anonymous: formData.is_anonymous,
      })

      if (result.error) {
        alert(`Error: ${result.error}`)
      } else {
        setFormData({
          incident_type: 'harassment',
          severity_level: 'medium',
          description: '',
          is_anonymous: true,
        })
        setShowForm(false)
        loadIncidents(location.latitude, location.longitude)
      }
    } catch (err) {
      alert('Failed to report incident')
    }
  }

  const handleVerifyIncident = async (incidentId: string) => {
    try {
      await safeRouteAPI.verifyIncident(incidentId)
      loadIncidents(location!.latitude, location!.longitude)
    } catch (err) {
      alert('Failed to verify incident')
    }
  }

  const getSeverityColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-100 border-red-300 text-red-800'
      case 'high':
        return 'bg-orange-100 border-orange-300 text-orange-800'
      case 'medium':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800'
      case 'low':
        return 'bg-green-100 border-green-300 text-green-800'
      default:
        return 'bg-gray-100 border-gray-300'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Community Safety</h1>
          <p className="text-sm opacity-90">Report and verify incidents</p>
        </div>
        <button
          onClick={() => router.back()}
          className="text-2xl"
        >
          ←
        </button>
      </div>

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* Report Incident Button */}
        <Button onClick={() => setShowForm(!showForm)} className="w-full bg-red-600 hover:bg-red-700">
          <Plus className="w-4 h-4 mr-2" />
          Report Incident
        </Button>

        {/* Report Form */}
        {showForm && (
          <Card>
            <CardContent className="p-4">
              <form onSubmit={handleReportIncident} className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Incident Type</label>
                  <select
                    value={formData.incident_type}
                    onChange={(e) => setFormData({ ...formData, incident_type: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="harassment">Harassment</option>
                    <option value="robbery">Robbery</option>
                    <option value="accident">Accident</option>
                    <option value="assault">Assault</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Severity</label>
                  <select
                    value={formData.severity_level}
                    onChange={(e) => setFormData({ ...formData, severity_level: e.target.value })}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="What happened?"
                    className="w-full px-3 py-2 border rounded-md text-sm"
                    rows={3}
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.is_anonymous}
                    onChange={(e) => setFormData({ ...formData, is_anonymous: e.target.checked })}
                    className="mr-2"
                  />
                  <label className="text-sm">Report anonymously</label>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-red-600 hover:bg-red-700">
                    Report
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setShowForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Incidents List */}
        <div className="text-sm text-gray-600 mb-2">
          {location && `Showing incidents within 5km of your location`}
        </div>

        {loading ? (
          <div className="text-center text-gray-500">Loading incidents...</div>
        ) : incidents.length === 0 ? (
          <Card className="bg-green-50">
            <CardContent className="p-4 text-center text-sm">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No incidents reported in your area. Stay safe!</p>
            </CardContent>
          </Card>
        ) : (
          incidents.map((incident) => (
            <Card key={incident.id} className={`border-2 ${getSeverityColor(incident.severity_level)}`}>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-semibold flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        {incident.incident_type.toUpperCase()}
                      </div>
                      <div className="text-xs opacity-75 mt-1">
                        {incident.severity_level.toUpperCase()}
                      </div>
                    </div>
                    {incident.is_verified && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                  </div>

                  {incident.description && (
                    <p className="text-sm">{incident.description}</p>
                  )}

                  <div className="text-xs opacity-75">
                    Verified by {incident.verification_count} people
                  </div>

                  {!incident.is_verified && (
                    <Button
                      onClick={() => handleVerifyIncident(incident.id)}
                      size="sm"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-xs"
                    >
                      Verify This Report
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
