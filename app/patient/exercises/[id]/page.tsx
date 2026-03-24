"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle,
  Clock,
  Target,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Volume2,
  Maximize
} from 'lucide-react'

export default function ExerciseDetailPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSet, setCurrentSet] = useState(1)
  const [completedSets, setCompletedSets] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)

  const exercise = {
    id: '1',
    title: 'Pelvic Tilts',
    description: 'Gentle exercise to strengthen lower back and core muscles',
    bodyArea: ['Lower Back', 'Core'],
    difficulty: 'beginner',
    duration: 10,
    sets: 3,
    reps: 10,
    instructions: [
      'Lie on your back with knees bent and feet flat on the floor',
      'Tighten your abdominal muscles and gently flatten your lower back against the floor',
      'Hold for 5 seconds',
      'Relax and repeat'
    ],
    tips: [
      'Breathe normally throughout the exercise',
      'Don\'t hold your breath',
      'Keep movements slow and controlled'
    ],
    videoUrl: '/videos/pelvic-tilt.mp4',
    thumbnailUrl: '/exercises/pelvic-tilt.jpg'
  }

  const nextExercise = {
    id: '2',
    title: 'Glute Bridges',
    duration: 12
  }

  const handleSetComplete = () => {
    if (currentSet < exercise.sets) {
      setCompletedSets(completedSets + 1)
      setCurrentSet(currentSet + 1)
    } else {
      setIsCompleted(true)
      setCompletedSets(exercise.sets)
    }
  }

  const progressPercentage = (completedSets / exercise.sets) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" className="mb-4">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Today's Plan
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{exercise.title}</h1>
              <div className="flex items-center space-x-4 text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{exercise.duration} min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="h-4 w-4" />
                  <span>{exercise.sets} sets × {exercise.reps} reps</span>
                </div>
                <Badge variant="outline">{exercise.difficulty}</Badge>
              </div>
            </div>
            {isCompleted && (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle className="h-3 w-3 mr-1" />
                Completed
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card className="border-0 shadow-sm overflow-hidden">
              <div className="relative aspect-video bg-black rounded-t-lg">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Play className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-white text-sm">Video demonstration</p>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="secondary">
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="secondary">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="secondary">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Instructions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
                <CardDescription>Follow these steps for proper form</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exercise.instructions.map((instruction, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                        index + 1 <= currentSet 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <p className="text-sm leading-relaxed">{instruction}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Tips for Success</CardTitle>
                <CardDescription>Important reminders for this exercise</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exercise.tips.map((tip, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-blue-800">!</span>
                      </div>
                      <p className="text-sm text-blue-800">{tip}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pain Warning */}
            <Card className="border-0 shadow-sm border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-red-800 mb-1">Pain Warning</h4>
                    <p className="text-sm text-red-600">
                      Stop immediately if you experience sharp pain, numbness, or tingling. 
                      Mild muscle soreness is normal, but this exercise should not hurt.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Set Progress */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Current Set</span>
                  <span className="text-2xl font-bold">{currentSet}/{exercise.sets}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>

                <div className="text-center">
                  <p className="text-3xl font-bold mb-2">{exercise.reps}</p>
                  <p className="text-sm text-muted-foreground">repetitions</p>
                </div>

                {!isCompleted ? (
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleSetComplete}
                  >
                    Complete Set {currentSet}
                  </Button>
                ) : (
                  <Button className="w-full" size="lg" disabled>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Exercise Completed
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Related Exercises */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Next Exercise</CardTitle>
                <CardDescription>Continue with your program</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{nextExercise.title}</h4>
                    <p className="text-sm text-muted-foreground">{nextExercise.duration} min</p>
                  </div>
                  <Button size="sm" disabled={!isCompleted}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Today's Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Exercises</span>
                  <span className="text-sm font-medium">2/4 completed</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Time spent</span>
                  <span className="text-sm font-medium">18 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Estimated remaining</span>
                  <span className="text-sm font-medium">22 min</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
