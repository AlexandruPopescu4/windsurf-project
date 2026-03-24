"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { AdherenceChart } from '@/components/charts/adherence-chart'
import { PainChart } from '@/components/charts/pain-chart'
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  Clock,
  Activity,
  Heart,
  Download,
  Share
} from 'lucide-react'
import { mockAdherenceData, mockPainData } from '@/mock-data/dashboard'

export default function PatientProgressPage() {
  const milestones = [
    {
      id: '1',
      title: 'First Week Complete',
      description: 'Successfully completed first week of exercises',
      date: '2024-02-08',
      icon: '🎯',
      achieved: true
    },
    {
      id: '2',
      title: 'Pain Reduced by 25%',
      description: 'Significant improvement in pain levels',
      date: '2024-02-22',
      icon: '📉',
      achieved: true
    },
    {
      id: '3',
      title: '50% Pain Reduction',
      description: 'Halfway to pain-free goal',
      date: '2024-03-07',
      icon: '🎉',
      achieved: true
    },
    {
      id: '4',
      title: 'Program Completion',
      description: 'Complete 12-week recovery program',
      date: '2024-04-30',
      icon: '🏆',
      achieved: false
    }
  ]

  const weeklyStats = [
    { week: 'Week 1', adherence: 85, pain: 7, sessions: 5 },
    { week: 'Week 2', adherence: 90, pain: 6, sessions: 6 },
    { week: 'Week 3', adherence: 88, pain: 5, sessions: 6 },
    { week: 'Week 4', adherence: 92, pain: 4, sessions: 7 },
    { week: 'Week 5', adherence: 87, pain: 4, sessions: 6 },
    { week: 'Week 6', adherence: 95, pain: 3, sessions: 7 },
    { week: 'Week 7', adherence: 89, pain: 3, sessions: 6 },
    { week: 'Week 8', adherence: 93, pain: 2, sessions: 7 }
  ]

  const currentWeek = weeklyStats[weeklyStats.length - 1]
  const overallAdherence = Math.round(weeklyStats.reduce((acc, week) => acc + week.adherence, 0) / weeklyStats.length)
  const painReduction = Math.round(((weeklyStats[0].pain - currentWeek.pain) / weeklyStats[0].pain) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Your Progress</h1>
              <p className="text-muted-foreground">Track your recovery journey and celebrate achievements</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <Share className="h-4 w-4 mr-2" />
                Share Progress
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Target className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-2xl font-bold text-green-600">{overallAdherence}%</span>
              </div>
              <p className="text-sm font-medium">Overall Adherence</p>
              <p className="text-xs text-muted-foreground">Excellent consistency</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-2xl font-bold text-blue-600">{painReduction}%</span>
              </div>
              <p className="text-sm font-medium">Pain Reduction</p>
              <p className="text-xs text-muted-foreground">From 7/10 to 2/10</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
                <span className="text-2xl font-bold text-purple-600">8</span>
              </div>
              <p className="text-sm font-medium">Weeks Active</p>
              <p className="text-xs text-muted-foreground">Since Feb 1, 2024</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Award className="h-4 w-4 text-yellow-600" />
                </div>
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <p className="text-sm font-medium">Milestones</p>
              <p className="text-xs text-muted-foreground">Achievements unlocked</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Adherence Chart */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Adherence Trends</span>
              </CardTitle>
              <CardDescription>Your exercise completion rate over time</CardDescription>
            </CardHeader>
            <CardContent>
              <AdherenceChart data={mockAdherenceData} />
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                  <strong>Great job!</strong> Your adherence has improved by 8% over the past month.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pain Chart */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5" />
                <span>Pain Level History</span>
              </CardTitle>
              <CardDescription>How your pain levels have changed</CardDescription>
            </CardHeader>
            <CardContent>
              <PainChart data={mockPainData} />
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Excellent progress!</strong> Your pain has decreased by 71% since starting.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Breakdown */}
        <Card className="border-0 shadow-sm mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Weekly Breakdown</span>
            </CardTitle>
            <CardDescription>Detailed performance by week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-4 text-sm font-medium">Week</th>
                    <th className="text-left py-2 px-4 text-sm font-medium">Adherence</th>
                    <th className="text-left py-2 px-4 text-sm font-medium">Pain Level</th>
                    <th className="text-left py-2 px-4 text-sm font-medium">Sessions</th>
                    <th className="text-left py-2 px-4 text-sm font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyStats.map((week, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-sm">{week.week}</p>
                          <p className="text-xs text-muted-foreground">
                            {index === weeklyStats.length - 1 ? 'Current' : 'Completed'}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16">
                            <Progress value={week.adherence} className="h-2" />
                          </div>
                          <span className="text-sm font-medium">{week.adherence}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            week.pain <= 3 ? 'bg-green-500' :
                            week.pain <= 6 ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className="text-sm">{week.pain}/10</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm">{week.sessions}</span>
                      </td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant={week.adherence >= 90 ? "default" : "outline"}
                          className={week.adherence >= 90 ? "bg-green-100 text-green-800" : ""}
                        >
                          {week.adherence >= 90 ? 'Excellent' : week.adherence >= 80 ? 'Good' : 'Needs Work'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Milestones Timeline */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Recovery Milestones</span>
            </CardTitle>
            <CardDescription>Celebrate your achievements along the way</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={milestone.id} className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0 ${
                    milestone.achieved 
                      ? 'bg-green-100 border-2 border-green-300' 
                      : 'bg-muted border-2 border-muted-foreground/20'
                  }`}>
                    {milestone.icon}
                  </div>
                  <div className={`flex-1 ${!milestone.achieved ? 'opacity-50' : ''}`}>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium">{milestone.title}</h4>
                      {milestone.achieved && (
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          <Award className="h-3 w-3 mr-1" />
                          Achieved
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{milestone.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {milestone.achieved ? `Completed on ${milestone.date}` : `Target: ${milestone.date}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
