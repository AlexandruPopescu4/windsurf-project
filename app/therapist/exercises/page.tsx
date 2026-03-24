"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { 
  Search, 
  Filter, 
  Plus, 
  Clock,
  Target,
  Dumbbell,
  Play,
  Edit,
  Trash2,
  GripVertical,
  X
} from 'lucide-react'
import { mockExercises } from '@/mock-data/exercises'

export default function ExerciseProgramBuilderPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedExercises, setSelectedExercises] = useState<string[]>([])
  const [programName, setProgramName] = useState('Lower Back Recovery Program')
  const [programDescription, setProgramDescription] = useState('Comprehensive program for lower back pain relief and strengthening')

  const filteredExercises = mockExercises.filter(exercise => 
    exercise.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exercise.bodyArea.some(area => area.toLowerCase().includes(searchTerm.toLowerCase())) ||
    exercise.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const addExercise = (exerciseId: string) => {
    if (!selectedExercises.includes(exerciseId)) {
      setSelectedExercises([...selectedExercises, exerciseId])
    }
  }

  const removeExercise = (exerciseId: string) => {
    setSelectedExercises(selectedExercises.filter(id => id !== exerciseId))
  }

  const selectedExercisesData = mockExercises.filter(ex => selectedExercises.includes(ex.id))

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          
          <main className="p-6">
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Exercise Program Builder</h1>
              <p className="text-muted-foreground">Create personalized exercise programs for your patients</p>
            </div>

            {/* Program Details */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Program Details</CardTitle>
                <CardDescription>Basic information about this exercise program</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Program Name</label>
                    <Input
                      value={programName}
                      onChange={(e) => setProgramName(e.target.value)}
                      placeholder="Enter program name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Patient</label>
                    <Input value="Sarah Johnson" readOnly className="bg-muted" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <Input
                    value={programDescription}
                    onChange={(e) => setProgramDescription(e.target.value)}
                    placeholder="Describe the program goals"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Exercise Library */}
              <Card>
                <CardHeader>
                  <CardTitle>Exercise Library</CardTitle>
                  <CardDescription>Choose exercises to add to the program</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search exercises..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {filteredExercises.map((exercise) => (
                      <div key={exercise.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4 className="font-medium">{exercise.title}</h4>
                              <Badge className={getDifficultyColor(exercise.difficulty)}>
                                {exercise.difficulty}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{exercise.description}</p>
                            <div className="flex flex-wrap gap-1 mb-2">
                              {exercise.bodyArea.map((area) => (
                                <Badge key={area} variant="outline" className="text-xs">
                                  {area}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{exercise.duration} min</span>
                              </div>
                              {exercise.sets && (
                                <div className="flex items-center space-x-1">
                                  <Target className="h-3 w-3" />
                                  <span>{exercise.sets} × {exercise.reps}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => addExercise(exercise.id)}
                            disabled={selectedExercises.includes(exercise.id)}
                            className="ml-2"
                          >
                            {selectedExercises.includes(exercise.id) ? (
                              <span className="text-green-600">✓</span>
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Selected Exercises */}
              <Card>
                <CardHeader>
                  <CardTitle>Selected Exercises ({selectedExercises.length})</CardTitle>
                  <CardDescription>Drag to reorder the exercises</CardDescription>
                </CardHeader>
                <CardContent>
                  {selectedExercises.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No exercises selected yet</p>
                      <p className="text-sm">Choose exercises from the library to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {selectedExercisesData.map((exercise, index) => (
                        <div key={exercise.id} className="border rounded-lg p-4 bg-muted/30">
                          <div className="flex items-start space-x-3">
                            <div className="mt-1">
                              <GripVertical className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium">{exercise.title}</h4>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => removeExercise(exercise.id)}
                                  className="h-6 w-6 p-0"
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <label className="text-xs text-muted-foreground">Sets</label>
                                  <Input
                                    type="number"
                                    defaultValue={exercise.sets || 3}
                                    className="h-8 mt-1"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-muted-foreground">Reps</label>
                                  <Input
                                    type="number"
                                    defaultValue={exercise.reps || 10}
                                    className="h-8 mt-1"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-muted-foreground">Duration (min)</label>
                                  <Input
                                    type="number"
                                    defaultValue={exercise.duration}
                                    className="h-8 mt-1"
                                  />
                                </div>
                                <div>
                                  <label className="text-xs text-muted-foreground">Frequency</label>
                                  <select className="w-full h-8 mt-1 text-sm border rounded px-2">
                                    <option>Daily</option>
                                    <option>3x/week</option>
                                    <option>2x/week</option>
                                    <option>Weekly</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Weekly Schedule */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Weekly Schedule</CardTitle>
                <CardDescription>Set which days the program should be performed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <Button
                      key={day}
                      variant={index < 5 ? 'default' : 'outline'}
                      size="sm"
                      className="h-12"
                    >
                      {day}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-8">
              <Button variant="outline">
                Save as Draft
              </Button>
              <div className="space-x-3">
                <Button variant="outline">
                  Preview Program
                </Button>
                <Button>
                  Send to Patient
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
