'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { safeRouteAPI } from '@/lib/api/saferoute-client'
import { Plus, Trash2, Phone } from 'lucide-react'
import type { EmergencyContact } from '@/lib/types/saferoute'

export default function ContactsPage() {
  const router = useRouter()
  const [contacts, setContacts] = useState<EmergencyContact[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    contact_name: '',
    contact_phone: '',
    relationship: '',
    priority: 1,
    contact_user_id: '',
  })
  const [searchUsers, setSearchUsers] = useState<Array<{ id: string; email: string }>>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    loadContacts()
  }, [])

  const loadContacts = async () => {
    try {
      const result = await safeRouteAPI.getEmergencyContacts()
      if (result.contacts) {
        setContacts(result.contacts)
      }
    } catch (err) {
      console.error('Failed to load contacts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const result = await safeRouteAPI.createEmergencyContact({
        contact_name: formData.contact_name,
        contact_phone: formData.contact_phone,
        relationship: formData.relationship,
        priority: formData.priority,
        contact_user_id: formData.contact_user_id || undefined,
      })

      if (result.error) {
        alert(`Error: ${result.error}`)
      } else {
        setFormData({ contact_name: '', contact_phone: '', relationship: '', priority: 1, contact_user_id: '' })
        setSearchUsers([])
        setSearchQuery('')
        setShowForm(false)
        loadContacts()
      }
    } catch (err) {
      alert('Failed to add contact')
    }
  }

  const searchRegisteredUsers = async (query: string) => {
    setSearchQuery(query)
    if (query.length < 2) {
      setSearchUsers([])
      return
    }

    setSearching(true)
    try {
      const response = await fetch('/api/users/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })
      const data = await response.json()
      setSearchUsers(data.users || [])
    } catch (err) {
      console.error('[v0] Search error:', err)
    } finally {
      setSearching(false)
    }
  }

  const selectUser = (userId: string, email: string) => {
    setFormData({
      ...formData,
      contact_user_id: userId,
      contact_name: email.split('@')[0],
      contact_phone: '',
    })
    setSearchUsers([])
    setSearchQuery('')
  }

  const handleDeleteContact = async (id: string) => {
    if (!confirm('Delete this contact?')) return

    try {
      await safeRouteAPI.deleteEmergencyContact(id)
      loadContacts()
    } catch (err) {
      alert('Failed to delete contact')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Emergency Contacts</h1>
          <p className="text-sm opacity-90">Add people to notify in emergencies</p>
        </div>
        <button
          onClick={() => router.back()}
          className="text-2xl"
        >
          ←
        </button>
      </div>

      <div className="p-4 space-y-4 max-w-md mx-auto">
        {/* Add Contact Button */}
        <Button onClick={() => setShowForm(!showForm)} className="w-full bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Emergency Contact
        </Button>

        {/* Add Contact Form */}
        {showForm && (
          <Card>
            <CardContent className="p-4">
              <form onSubmit={handleAddContact} className="space-y-3">
                {/* Option: Search Registered Users */}
                <div className="border-b pb-3">
                  <label className="text-sm font-medium">Search Registered Users (Optional)</label>
                  <p className="text-xs text-gray-500 mb-2">Find & add someone from app users</p>
                  <Input
                    type="email"
                    value={searchQuery}
                    onChange={(e) => searchRegisteredUsers(e.target.value)}
                    placeholder="Search email..."
                  />
                  {searchUsers.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {searchUsers.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => selectUser(u.id, u.email)}
                          className="w-full text-left p-2 bg-blue-50 hover:bg-blue-100 rounded text-sm"
                        >
                          {u.email} {formData.contact_user_id === u.id && '✓'}
                        </button>
                      ))}
                    </div>
                  )}
                  {formData.contact_user_id && (
                    <div className="mt-2 p-2 bg-green-50 text-sm rounded">
                      ✓ Registered user selected - Will receive in-app notifications
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium">Name</label>
                  <Input
                    value={formData.contact_name}
                    onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
                    placeholder="Mom"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Phone {!formData.contact_user_id && '(Required)'}</label>
                  <Input
                    type="tel"
                    value={formData.contact_phone}
                    onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                    placeholder="+1-555-0000"
                    required={!formData.contact_user_id}
                  />
                  {formData.contact_user_id && (
                    <p className="text-xs text-gray-500 mt-1">Phone optional - user will get in-app notification</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium">Relationship</label>
                  <Input
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    placeholder="Mother"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Priority (1-5, 1=highest)</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border rounded-md"
                  >
                    {[1, 2, 3, 4, 5].map((p) => (
                      <option key={p} value={p}>
                        Priority {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                    Save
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

        {/* Contacts List */}
        {loading ? (
          <div className="text-center text-gray-500">Loading contacts...</div>
        ) : contacts.length === 0 ? (
          <Card className="bg-yellow-50">
            <CardContent className="p-4 text-center text-sm">
              <p>No emergency contacts yet. Add your first one to get started.</p>
            </CardContent>
          </Card>
        ) : (
          contacts.map((contact) => (
            <Card key={contact.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-semibold">{contact.contact_name}</div>
                    <div className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                      <Phone className="w-4 h-4" />
                      {contact.contact_phone}
                    </div>
                    {contact.relationship && (
                      <div className="text-xs text-gray-500 mt-1">{contact.relationship}</div>
                    )}
                    <div className="text-xs text-blue-600 mt-1">Priority: {contact.priority}</div>
                  </div>
                  <button
                    onClick={() => handleDeleteContact(contact.id)}
                    className="text-red-500 hover:text-red-700 ml-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
