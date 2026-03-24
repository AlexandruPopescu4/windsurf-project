"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { EmptyExercises } from '@/components/ui/empty-state'
import { 
  Calendar, 
  Phone, 
  MessageCircle,
  Activity,
  Target,
  Clock
} from 'lucide-react'

export default function EmptyPatientDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
              <span className="text-lg font-medium">SJ</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Welcome, Sarah!</h1>
              <p className="text-muted-foreground">Your recovery journey is about to begin</p>
            </div>
          </div>
        </div>

        {/* Welcome Message */}
        <Card className="mb-8 border-0 shadow-sm bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Welcome to KineTrack!</h2>
            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
              Your therapist will soon assign you a personalized exercise program. 
              In the meantime, explore what KineTrack has to offer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Therapist
              </Button>
              <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-blue-600">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Session
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <EmptyExercises />

            {/* Getting Started Guide */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Getting Started</span>
                </CardTitle>
                <CardDescription>
                  How to make the most of your KineTrack experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                      <Target className="h-5 w-5 text-blue-600" />
                    </div>
                    <h4 className="font-medium mb-2">Complete Your Profile</h4>
                    <p className="text-sm text-muted-foreground">
                      Add your medical history and current condition details
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                      <Clock className="h-5 w-5 text-green-600" />
                    </div>
                    <h4 className="font-medium mb-2">Set Reminders</h4>
                    <p className="text-sm text-muted-foreground">
                      Configure exercise reminders to stay consistent
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                      <Activity className="h-5 w-5 text-purple-600" />
                    </div>
                    <h4 className="font-medium mb-2">Track Progress</h4>
                    <p className="text-sm text-muted-foreground">
                      Log pain levels and symptoms after each session
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mb-3">
                      <MessageCircle className="h-5 w-5 text-yellow-600" />
                    </div>
                    <h4 className="font-medium mb-2">Stay Connected</h4>
                    <p className="text-sm text-muted-foreground">
                      Communicate regularly with your therapist
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message Therapist
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Emergency Contact
                </Button>
              </CardContent>
            </Card>

            {/* Therapist Info */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Your Therapist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-muted rounded-full"></div>
                  <div>
                    <p className="font-medium">Dr. Emily Roberts</p>
                    <p className="text-sm text-muted-foreground">Physical Therapist</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Experience</span>
                    <span>10+ years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialization</span>
                    <span>Orthopedic</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">License</span>
                    <span>PT123456</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Tips for Success</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-sm text-blue-800 mb-1">Be Patient</h4>
                  <p className="text-xs text-blue-600">
                    Recovery takes time. Consistency is more important than intensity.
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-sm text-green-800 mb-1">Stay Positive</h4>
                  <p className="text-xs text-green-600">
                    A positive mindset can significantly impact your recovery speed.
                  </p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-sm text-purple-800 mb-1">Ask Questions</h4>
                  <p className="text-xs text-purple-600">
                    Never hesitate to reach out if you're unsure about anything.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
