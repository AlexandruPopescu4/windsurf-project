export interface Patient {
  id: string
  name: string
  email: string
  phone: string
  dateOfBirth: string
  condition: string
  status: 'active' | 'completed' | 'inactive'
  adherenceRate: number
  painLevel: number
  painTrend: 'improving' | 'stable' | 'worsening'
  nextSession: string
  avatar: string
  therapistId: string
  startDate: string
  lastActive: string
}

export interface Therapist {
  id: string
  name: string
  email: string
  phone: string
  specialization: string
  licenseNumber: string
  avatar: string
  activePatients: number
  totalPatients: number
}

export interface Exercise {
  id: string
  title: string
  description: string
  bodyArea: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number
  sets?: number
  reps?: number
  instructions: string[]
  tips: string[]
  videoUrl?: string
  thumbnailUrl: string
  category: string
}

export interface ExerciseProgram {
  id: string
  patientId: string
  therapistId: string
  name: string
  description: string
  exercises: ProgramExercise[]
  schedule: ProgramSchedule
  startDate: string
  endDate: string
  status: 'active' | 'completed' | 'paused'
}

export interface ProgramExercise {
  exerciseId: string
  exercise: Exercise
  sets: number
  reps: number
  duration: number
  frequency: string[]
  notes: string
}

export interface ProgramSchedule {
  monday: boolean
  tuesday: boolean
  wednesday: boolean
  thursday: boolean
  friday: boolean
  saturday: boolean
  sunday: boolean
}

export interface Session {
  id: string
  patientId: string
  programId: string
  date: string
  completed: boolean
  painLevel: number
  notes: string
  duration: number
  exercisesCompleted: number
  totalExercises: number
}

export interface Progress {
  patientId: string
  date: string
  painLevel: number
  adherenceRate: number
  sessionsCompleted: number
  mood: string
  notes: string
}

export interface Alert {
  id: string
  type: 'missed_session' | 'high_pain' | 'low_adherence' | 'milestone'
  patientId: string
  patientName: string
  message: string
  severity: 'low' | 'medium' | 'high'
  timestamp: string
  read: boolean
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  therapistId: string
  date: string
  time: string
  duration: number
  type: 'initial' | 'follow_up' | 'discharge'
  status: 'scheduled' | 'completed' | 'cancelled'
  notes: string
}

export interface DashboardStats {
  activePatients: number
  adherenceRate: number
  averagePainReduction: number
  weeklyCheckIns: number
  monthlySessions: number
  newPatients: number
}

export interface ChartData {
  name: string
  value: number
  date?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  avatar: string
  rating: number
}
