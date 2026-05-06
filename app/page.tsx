'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { AlertCircle, MapPin, Users, Shield, Heart, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-10 h-10" />
            <h1 className="text-4xl font-bold">SafeRoute</h1>
          </div>
          <p className="text-xl opacity-90 mb-8">Your Personal Safety Companion</p>
          <p className="text-lg opacity-80 mb-8">Real-time location tracking, emergency SOS, community safety alerts, and health monitoring all in one app.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={() => router.push('/auth/login')}
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold"
            >
              Sign In
            </Button>
            <Button
              onClick={() => router.push('/auth/register')}
              className="bg-orange-500 hover:bg-orange-600 px-8 py-6 text-lg font-semibold"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Core Features</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Phase 1 Features */}
          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <AlertCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Emergency SOS</h3>
                  <p className="text-sm text-gray-600">
                    One-tap emergency button that instantly alerts emergency contacts and your safety buddies with your exact location.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <MapPin className="w-8 h-8 text-blue-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Real-time Location</h3>
                  <p className="text-sm text-gray-600">
                    Continuous location sharing with trusted buddies so you&apos;re never truly alone. Easy privacy controls.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Heart className="w-8 h-8 text-pink-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Emergency Contacts</h3>
                  <p className="text-sm text-gray-600">
                    Store and prioritize emergency contacts. Auto-notify them with your location during SOS events.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Users className="w-8 h-8 text-purple-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Buddy System</h3>
                  <p className="text-sm text-gray-600">
                    Connect with trusted friends. Share location, receive alerts, and watch out for each other.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Shield className="w-8 h-8 text-yellow-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Community Alerts</h3>
                  <p className="text-sm text-gray-600">
                    Report incidents and see verified safety information from your community in real-time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex gap-4">
                <TrendingUp className="w-8 h-8 text-green-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Health Profile</h3>
                  <p className="text-sm text-gray-600">
                    Store medical info, allergies, and medications. Automatically shared in emergencies for better care.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How SafeRoute Works</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">1</div>
              <div>
                <h3 className="font-bold text-lg">Sign Up & Verify</h3>
                <p className="text-gray-600 mt-2">Create your account and add your emergency contacts and medical information.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">2</div>
              <div>
                <h3 className="font-bold text-lg">Connect with Buddies</h3>
                <p className="text-gray-600 mt-2">Invite trusted friends to be your safety buddies and start location sharing.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">3</div>
              <div>
                <h3 className="font-bold text-lg">Stay Safe</h3>
                <p className="text-gray-600 mt-2">Enable location tracking and go about your day. Help is just one tap away.</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">4</div>
              <div>
                <h3 className="font-bold text-lg">Emergency SOS</h3>
                <p className="text-gray-600 mt-2">If needed, press the SOS button to instantly alert everyone and emergency services.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Section */}
      <div className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Your Privacy Matters</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="font-bold mb-2">End-to-End Encryption</h3>
              <p className="text-sm text-gray-600">All location data is encrypted in transit and at rest.</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-bold mb-2">You Control Sharing</h3>
              <p className="text-sm text-gray-600">Choose exactly who sees your location and when.</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-3xl mb-3">⚖️</div>
              <h3 className="font-bold mb-2">No Ads, No Selling</h3>
              <p className="text-sm text-gray-600">We never sell your data to third parties.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Stay Safe?</h2>
          <p className="text-lg opacity-90 mb-8">Join thousands of users who trust SafeRoute to keep them safe.</p>
          <Button
            onClick={() => router.push('/auth/register')}
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold"
          >
            Create Your Account Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-gray-300 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">SafeRoute</h3>
              <p className="text-sm">Your personal safety companion for modern living.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Features</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Emergency SOS</a></li>
                <li><a href="#" className="hover:text-white">Location Sharing</a></li>
                <li><a href="#" className="hover:text-white">Community Safety</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>© 2026 SafeRoute. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
