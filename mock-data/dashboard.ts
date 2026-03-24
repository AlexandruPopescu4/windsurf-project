import { DashboardStats, Alert, Appointment, ChartData, Testimonial } from '@/lib/types'

export const mockDashboardStats: DashboardStats = {
  activePatients: 24,
  adherenceRate: 85,
  averagePainReduction: 42,
  weeklyCheckIns: 18,
  monthlySessions: 156,
  newPatients: 3
}

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'missed_session',
    patientId: '5',
    patientName: 'Lisa Thompson',
    message: 'Missed 3 consecutive sessions',
    severity: 'high',
    timestamp: '2024-03-24T09:00:00Z',
    read: false
  },
  {
    id: '2',
    type: 'high_pain',
    patientId: '3',
    patientName: 'Emma Rodriguez',
    message: 'Reported pain level 7/10 after yesterday\'s session',
    severity: 'medium',
    timestamp: '2024-03-24T08:30:00Z',
    read: false
  },
  {
    id: '3',
    type: 'milestone',
    patientId: '2',
    patientName: 'Michael Chen',
    message: 'Completed 4 weeks of program with 92% adherence',
    severity: 'low',
    timestamp: '2024-03-24T07:45:00Z',
    read: true
  },
  {
    id: '4',
    type: 'low_adherence',
    patientId: '5',
    patientName: 'Lisa Thompson',
    message: 'Adherence rate dropped below 50%',
    severity: 'medium',
    timestamp: '2024-03-23T16:20:00Z',
    read: true
  }
]

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'Sarah Johnson',
    therapistId: '1',
    date: '2024-03-26',
    time: '10:00 AM',
    duration: 45,
    type: 'follow_up',
    status: 'scheduled',
    notes: 'Review progress and adjust exercise program'
  },
  {
    id: '2',
    patientId: '6',
    patientName: 'David Kim',
    therapistId: '1',
    date: '2024-03-26',
    time: '11:00 AM',
    duration: 45,
    type: 'follow_up',
    status: 'scheduled',
    notes: 'Assess tennis elbow improvement'
  },
  {
    id: '3',
    patientId: '3',
    patientName: 'Emma Rodriguez',
    therapistId: '1',
    date: '2024-03-27',
    time: '2:00 PM',
    duration: 60,
    type: 'follow_up',
    status: 'scheduled',
    notes: 'Address increased pain levels'
  }
]

export const mockAdherenceData: ChartData[] = [
  { name: 'Week 1', value: 72 },
  { name: 'Week 2', value: 78 },
  { name: 'Week 3', value: 81 },
  { name: 'Week 4', value: 85 },
  { name: 'Week 5', value: 83 },
  { name: 'Week 6', value: 87 },
  { name: 'Week 7', value: 85 },
  { name: 'Week 8', value: 89 }
]

export const mockPainData: ChartData[] = [
  { name: 'Week 1', value: 7 },
  { name: 'Week 2', value: 6 },
  { name: 'Week 3', value: 5 },
  { name: 'Week 4', value: 4 },
  { name: 'Week 5', value: 4 },
  { name: 'Week 6', value: 3 },
  { name: 'Week 7', value: 3 },
  { name: 'Week 8', value: 2 }
]

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Patient',
    content: 'KineTrack has transformed my recovery journey. The exercises are easy to follow, and I love being able to track my progress daily.',
    avatar: '/avatars/sarah.jpg',
    rating: 5
  },
  {
    id: '2',
    name: 'Dr. Emily Roberts',
    role: 'Physical Therapist',
    content: 'As a therapist, KineTrack has revolutionized how I monitor patient adherence and adjust treatment plans. The data insights are invaluable.',
    avatar: '/avatars/emily.jpg',
    rating: 5
  },
  {
    id: '3',
    name: 'Michael Chen',
    role: 'Patient',
    content: 'The video demonstrations and clear instructions make it easy to do my exercises correctly at home. I\'ve recovered faster than expected!',
    avatar: '/avatars/michael.jpg',
    rating: 5
  }
]
