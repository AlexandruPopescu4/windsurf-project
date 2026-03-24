"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { AdherenceChart } from '@/components/charts/adherence-chart'
import { PainChart } from '@/components/charts/pain-chart'
import { 
  ArrowLeft, 
  Calendar, 
  Phone, 
  Mail, 
  Activity,
  TrendingUp,
  Clock,
  Target,
  Award,
  Edit,
  MessageSquare,
  FileText,
  Dumbbell
} from 'lucide-react'
import { mockPatients } from '@/mock-data/patients'
import { mockAdherenceData, mockPainData } from '@/mock-data/dashboard'

// Mock patient data - in real app this would come from params
const patient = mockPatients[0] // Sarah Johnson

export default function PatientProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          
          <main className="p-6">
            {/* Back Button */}
            <div className="mb-6">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Patients
              </Button>
            </div>

            {/* Patient Header */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={patient.avatar} alt={patient.name} />
                      <AvatarFallback className="text-lg">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h1 className="text-3xl font-bold mb-2">{patient.name}</h1>
                      <div className="space-y-1 text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4" />
                          <span>{patient.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4" />
                          <span>{patient.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>DOB: {patient.dateOfBirth}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button variant="outline">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recovery Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Status</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <Badge variant={patient.status === 'active' ? 'success' : 'secondary'} className="mb-2">
                    {patient.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground">
                    Since {patient.startDate}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Adherence Rate</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{patient.adherenceRate}%</div>
                  <Progress value={patient.adherenceRate} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pain Level</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{patient.painLevel}/10</div>
                  <div className="flex items-center space-x-1 mt-2">
                    <div className={`w-2 h-2 rounded-full ${
                      patient.painTrend === 'improving' ? 'bg-green-500' :
                      patient.painTrend === 'worsening' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <span className="text-xs text-muted-foreground capitalize">
                      {patient.painTrend}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Next Session</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-lg font-bold">{patient.nextSession}</div>
                  <p className="text-xs text-muted-foreground">
                    Follow-up appointment
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Tabs */}
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="exercise-program">Exercise Program</TabsTrigger>
                <TabsTrigger value="progress">Progress</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Condition Details</CardTitle>
                      <CardDescription>Primary diagnosis and treatment focus</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-medium mb-2">Primary Condition</h4>
                        <p className="text-muted-foreground">{patient.condition}</p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Treatment Goals</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Reduce pain from 7/10 to 2/10</li>
                          <li>• Improve range of motion by 50%</li>
                          <li>• Return to normal daily activities</li>
                          <li>• Prevent future injuries</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>Latest sessions and check-ins</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div>
                            <p className="font-medium text-sm">Completed Session</p>
                            <p className="text-xs text-muted-foreground">Lower Back Exercises</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">Today</p>
                            <p className="text-xs text-muted-foreground">Pain: 3/10</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div>
                            <p className="font-medium text-sm">Weekly Check-in</p>
                            <p className="text-xs text-muted-foreground">Progress update</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">2 days ago</p>
                            <p className="text-xs text-muted-foreground">Good progress</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="exercise-program" className="space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Current Exercise Program</CardTitle>
                      <CardDescription>Lower Back Recovery - Phase 2</CardDescription>
                    </div>
                    <Button>
                      <Edit className="h-4 w-4 mr-2" />
                      Modify Program
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Dumbbell className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">Pelvic Tilts</h4>
                              <p className="text-sm text-muted-foreground">Core Stability</p>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>• 3 sets of 10 repetitions</p>
                            <p>• Hold 5 seconds each</p>
                            <p>• Daily</p>
                          </div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                              <Dumbbell className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">Glute Bridges</h4>
                              <p className="text-sm text-muted-foreground">Lower Body</p>
                            </div>
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <p>• 3 sets of 12 repetitions</p>
                            <p>• Hold 3 seconds each</p>
                            <p>• 3x per week</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="progress" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Adherence Trends</CardTitle>
                      <CardDescription>Exercise completion rate over time</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <AdherenceChart data={mockAdherenceData} />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Pain Level History</CardTitle>
                      <CardDescription>Pain scores reported by patient</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <PainChart data={mockPainData} />
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recovery Milestones</CardTitle>
                    <CardDescription>Key achievements in the recovery journey</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-3 rounded-lg bg-green-50 border border-green-200">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                          <Award className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-green-800">Pain Reduced by 50%</p>
                          <p className="text-sm text-green-600">Achieved on March 15, 2024</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <Target className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-blue-800">80% Adherence Rate</p>
                          <p className="text-sm text-blue-600">Maintained for 4 weeks</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="space-y-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Therapist Notes</CardTitle>
                      <CardDescription>Clinical observations and treatment notes</CardDescription>
                    </div>
                    <Button>
                      <FileText className="h-4 w-4 mr-2" />
                      Add Note
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium">Dr. Emily Roberts</p>
                          <p className="text-sm text-muted-foreground">March 20, 2024</p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Patient showing excellent progress. Pain levels have decreased from 7/10 to 3/10. 
                          Range of motion improved significantly. Continue current exercise program for 2 more weeks 
                          before advancing to phase 3.
                        </p>
                      </div>
                      <div className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium">Dr. Emily Roberts</p>
                          <p className="text-sm text-muted-foreground">March 13, 2024</p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Patient responding well to treatment. Adherence rate at 85%. 
                          Some difficulty with pelvic tilts - provided additional guidance on proper form.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </div>
  )
}
