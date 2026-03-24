"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Calendar, 
  Clock, 
  Target, 
  TrendingUp,
  Award,
  Play,
  CheckCircle,
  Activity,
  Heart,
  Flame
} from 'lucide-react'

export default function PatientDashboard() {
  const todayExercises = [
    { id: '1', title: 'Pelvic Tilts', sets: 3, reps: 10, completed: true },
    { id: '2', title: 'Glute Bridges', sets: 3, reps: 12, completed: true },
    { id: '3', title: 'Wall Slides', sets: 3, reps: 8, completed: false },
    { id: '4', title: 'Mini Squats', sets: 3, reps: 15, completed: false }
  ]

  const completedToday = todayExercises.filter(ex => ex.completed).length
  const totalToday = todayExercises.length
  const completionPercentage = (completedToday / totalToday) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src="/avatars/sarah.jpg" alt="Sarah Johnson" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold">Welcome back, Sarah!</h1>
                <p className="text-muted-foreground">Let's continue your recovery journey</p>
              </div>
            </div>
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Session
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Flame className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-2xl font-bold text-orange-500">7</span>
              </div>
              <p className="text-sm font-medium">Day Streak</p>
              <p className="text-xs text-muted-foreground">Keep it going!</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Target className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-2xl font-bold text-green-600">87%</span>
              </div>
              <p className="text-sm font-medium">Adherence Rate</p>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-4 w-4 text-purple-600" />
                </div>
                <span className="text-2xl font-bold text-purple-600">3/10</span>
              </div>
              <p className="text-sm font-medium">Current Pain Level</p>
              <p className="text-xs text-muted-foreground">Down from 7/10</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Award className="h-4 w-4 text-yellow-600" />
                </div>
                <span className="text-2xl font-bold text-yellow-600">12</span>
              </div>
              <p className="text-sm font-medium">Sessions Completed</p>
              <p className="text-xs text-muted-foreground">Total progress</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Plan */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Today's Plan</span>
                </CardTitle>
                <CardDescription>
                  {completedToday}/{totalToday} exercises completed today
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Daily Progress</span>
                    <span>{Math.round(completionPercentage)}%</span>
                  </div>
                  <Progress value={completionPercentage} className="h-2" />
                </div>

                <div className="space-y-3">
                  {todayExercises.map((exercise) => (
                    <div key={exercise.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          exercise.completed 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-muted text-muted-foreground'
                        }`}>
                          {exercise.completed ? (
                            <CheckCircle className="h-5 w-5" />
                          ) : (
                            <Play className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium">{exercise.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {exercise.sets} sets × {exercise.reps} reps
                          </p>
                        </div>
                      </div>
                      <Button 
                        size="sm" 
                        variant={exercise.completed ? "outline" : "default"}
                        className={exercise.completed ? "text-green-600 border-green-200" : ""}
                      >
                        {exercise.completed ? 'Completed' : 'Start'}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Daily Check-in */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5" />
                  <span>Daily Check-in</span>
                </CardTitle>
                <CardDescription>
                  How are you feeling today?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-3 block">Pain Level (0-10)</label>
                  <div className="flex items-center space-x-2">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                      <button
                        key={level}
                        className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
                          level <= 3 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200'
                            : level <= 6
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">How was your session?</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="justify-start">
                      😊 Easy
                    </Button>
                    <Button variant="outline" className="justify-start">
                      💪 Just Right
                    </Button>
                    <Button variant="outline" className="justify-start">
                      😤 Challenging
                    </Button>
                    <Button variant="outline" className="justify-start">
                      😫 Too Hard
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Notes (optional)</label>
                  <textarea 
                    className="w-full p-3 border rounded-lg text-sm resize-none"
                    rows={3}
                    placeholder="Any pain, discomfort, or progress to report?"
                  />
                </div>

                <Button className="w-full">
                  Submit Check-in
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Motivational Card */}
            <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Great Progress!</h3>
                    <p className="text-sm text-blue-100">You're doing amazing</p>
                  </div>
                </div>
                <p className="text-sm text-blue-100 mb-4">
                  Your pain has decreased by 57% since starting the program. Keep up the excellent work!
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">7 days</div>
                  <div className="text-sm text-blue-100">consistency streak</div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Sessions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Upcoming</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium text-sm">Next Session</p>
                    <p className="text-xs text-muted-foreground">Dr. Emily Roberts</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">Mar 26</p>
                    <p className="text-xs text-muted-foreground">10:00 AM</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Reschedule
                </Button>
              </CardContent>
            </Card>

            {/* Quick Tips */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Quick Tips</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-sm text-blue-800 mb-1">Stay Hydrated</h4>
                  <p className="text-xs text-blue-600">
                    Drink water before, during, and after exercises for optimal performance.
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-sm text-green-800 mb-1">Listen to Your Body</h4>
                  <p className="text-xs text-green-600">
                    It's normal to feel some muscle soreness, but stop if you feel sharp pain.
                  </p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <h4 className="font-medium text-sm text-purple-800 mb-1">Consistency is Key</h4>
                  <p className="text-xs text-purple-600">
                    Even 10 minutes daily is better than one long session per week.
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
