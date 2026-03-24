import { Therapist } from '@/lib/types'

export const mockTherapists: Therapist[] = [
  {
    id: '1',
    name: 'Dr. Emily Roberts',
    email: 'emily.roberts@kinetrack.com',
    phone: '+1 (555) 987-6543',
    specialization: 'Orthopedic Physical Therapy',
    licenseNumber: 'PT123456',
    avatar: '/avatars/emily.jpg',
    activePatients: 24,
    totalPatients: 156
  },
  {
    id: '2',
    name: 'Dr. Marcus Johnson',
    email: 'marcus.johnson@kinetrack.com',
    phone: '+1 (555) 876-5432',
    specialization: 'Sports Physical Therapy',
    licenseNumber: 'PT789012',
    avatar: '/avatars/marcus.jpg',
    activePatients: 18,
    totalPatients: 89
  }
]
