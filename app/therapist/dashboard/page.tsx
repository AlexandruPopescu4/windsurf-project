"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { AdherenceChart } from '@/components/charts/adherence-chart'
import { PainChart } from '@/components/charts/pain-chart'
import { 
  Users, 
  TrendingUp, 
  Activity, 
  Calendar,
  Bell,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Target,
  Heart
} from 'lucide-react'
import { 
  mockDashboardStats, 
  mockAlerts, 
  mockAppointments, 
  mockAdherenceData, 
  mockPainData 
} from '@/mock-data/dashboard'
import { mockPatients } from '@/mock-data/patients'

export default function TherapistDashboard() {
  const recentPatients = mockPatients.slice(0, 4)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header notificationCount={mockAlerts.filter(a => !a.read).length} />
          
          <main className="p-8">
            {/* Page Header */}
            <div className="space-y-2 pb-8">
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your patients today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200 p-6 group hover:shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex items-center text-green-600 text-sm">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>+3</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold">{mockDashboardStats.activePatients}</div>
                  <p className="text-sm text-muted-foreground">Active Patients</p>
                  <p className="text-xs text-muted-foreground">from last month</p>
                </div>
              </Card>

              <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200 p-6 group hover:shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Target className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="flex items-center text-green-600 text-sm">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>+5%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold">{mockDashboardStats.adherenceRate}%</div>
                  <p className="text-sm text-muted-foreground">Adherence Rate</p>
                  <p className="text-xs text-muted-foreground">improvement</p>
                </div>
              </Card>

              <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200 p-6 group hover:shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex items-center text-green-600 text-sm">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>+8%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold">{mockDashboardStats.averagePainReduction}%</div>
                  <p className="text-sm text-muted-foreground">Pain Reduction</p>
                  <p className="text-xs text-muted-foreground">average improvement</p>
                </div>
              </Card>

              <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200 p-6 group hover:shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calendar className="h-6 w-6 text-amber-600" />
                  </div>
                  <div className="flex items-center text-green-600 text-sm">
                    <ArrowUpRight className="h-4 w-4 mr-1" />
                    <span>+2</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold">{mockDashboardStats.weeklyCheckIns}</div>
                  <p className="text-sm text-muted-foreground">Weekly Check-ins</p>
                  <p className="text-xs text-muted-foreground">from last week</p>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Charts Section */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="rounded-2xl bg-white/50 backdrop-blur-sm border border-border/50 shadow-sm p-6">
                  <CardHeader>
                    <div className="flex items-center justify-between py-6">
                      <div>
                        <CardTitle className="flex items-center space-x-2">
                          <Target className="h-5 w-5 text-primary" />
                          <span>Adherence Trends</span>
                        </CardTitle>
                        <CardDescription>Patient adherence over the past 8 weeks</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <AdherenceChart data={mockAdherenceData} />
                    <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-emerald-600" />
                        <p className="text-sm text-emerald-800 font-medium">
                          Excellent progress! Adherence has improved by 8% over the past month.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="rounded-2xl bg-white/50 backdrop-blur-sm border border-border/50 shadow-sm p-6">
                  <CardHeader>
                    <div className="flex items-center justify-between py-6">
                      <div>
                        <CardTitle className="flex items-center space-x-2">
                          <Heart className="h-5 w-5 text-primary" />
                          <span>Pain Level Trends</span>
                        </CardTitle>
                        <CardDescription>Average pain scores across all patients</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <PainChart data={mockPainData} />
                    <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-200">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                        <p className="text-sm text-blue-800 font-medium">
                          Outstanding! Average pain has decreased by 71% since program start.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Alerts */}
                <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Bell className="h-5 w-5" />
                        <span>Recent Alerts</span>
                      </div>
                      <Badge variant="secondary" className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 bg-muted text-muted-foreground hover:bg-muted/80">
                        {mockAlerts.filter(a => !a.read).length} new
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockAlerts.slice(0, 4).map((alert) => (
                      <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          alert.severity === 'high' ? 'bg-red-500' :
                          alert.severity === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-medium">{alert.patientName}</p>
                            <span className="text-xs text-muted-foreground">
                              {new Date(alert.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{alert.message}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Upcoming Appointments */}
                <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5" />
                      <span>Upcoming</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {mockAppointments.slice(0, 3).map((appointment) => (
                      <div key={appointment.id} className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:border-border/80 transition-colors">
                        <div>
                          <p className="font-medium">{appointment.patientName}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-sm text-muted-foreground">{appointment.date}</span>
                            <span className="text-xs text-muted-foreground">•</span>
                            <span className="text-sm text-muted-foreground">{appointment.time}</span>
                          </div>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`premium-badge-secondary ${
                            appointment.type === 'initial' ? 'border-blue-200 text-blue-700' :
                            appointment.type === 'follow_up' ? 'border-emerald-200 text-emerald-700' :
                            'border-purple-200 text-purple-700'
                          }`}
                        >
                          {appointment.type.replace('_', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentPatients.map((patient) => (
                      <div key={patient.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
                            <Users className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{patient.name}</p>
                            <p className="text-xs text-muted-foreground">
                              Active {new Date(patient.lastActive).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-1">
                            {patient.painTrend === 'improving' ? (
                              <ArrowDownRight className="h-4 w-4 text-emerald-500" />
                            ) : patient.painTrend === 'worsening' ? (
                              <ArrowUpRight className="h-4 w-4 text-red-500" />
                            ) : (
                              <div className="h-4 w-4 bg-amber-500 rounded-full" />
                            )}
                            <span className="text-xs text-muted-foreground">
                              {patient.adherenceRate}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
