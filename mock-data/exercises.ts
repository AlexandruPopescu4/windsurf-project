import { Exercise } from '@/lib/types'

export const mockExercises: Exercise[] = [
  {
    id: '1',
    title: 'Pelvic Tilt',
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
    thumbnailUrl: '/exercises/pelvic-tilt.jpg',
    category: 'Core Stability'
  },
  {
    id: '2',
    title: 'Shoulder Blade Squeezes',
    description: 'Improves posture and strengthens upper back muscles',
    bodyArea: ['Shoulders', 'Upper Back'],
    difficulty: 'beginner',
    duration: 8,
    sets: 3,
    reps: 12,
    instructions: [
      'Sit or stand with good posture',
      'Squeeze your shoulder blades together',
      'Hold for 3-5 seconds',
      'Relax and repeat'
    ],
    tips: [
      'Keep shoulders down away from ears',
      'Focus on the muscles between your shoulder blades',
      'Can be done throughout the day'
    ],
    thumbnailUrl: '/exercises/shoulder-squeezes.jpg',
    category: 'Posture'
  },
  {
    id: '3',
    title: 'Wall Slides',
    description: 'Improves shoulder mobility and scapular movement',
    bodyArea: ['Shoulders', 'Upper Back'],
    difficulty: 'intermediate',
    duration: 12,
    sets: 3,
    reps: 8,
    instructions: [
      'Stand with back against wall, feet 6 inches from wall',
      'Place forearms against wall with elbows at 90 degrees',
      'Slowly slide arms upward while keeping contact with wall',
      'Return to starting position'
    ],
    tips: [
      'Keep core engaged',
      'Don\'t arch your back',
      'Stop if you feel sharp pain'
    ],
    thumbnailUrl: '/exercises/wall-slides.jpg',
    category: 'Mobility'
  },
  {
    id: '4',
    title: 'Mini Squats',
    description: 'Strengthens quadriceps and glutes while protecting knees',
    bodyArea: ['Knees', 'Hips', 'Quadriceps'],
    difficulty: 'beginner',
    duration: 10,
    sets: 3,
    reps: 15,
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower yourself as if sitting in a chair',
      'Only go down as far as comfortable',
      'Return to standing position'
    ],
    tips: [
      'Keep knees behind toes',
      'Keep chest up and back straight',
      'Use chair for support if needed'
    ],
    thumbnailUrl: '/exercises/mini-squats.jpg',
    category: 'Lower Body'
  },
  {
    id: '5',
    title: 'Neck Chin Tucks',
    description: 'Relieves neck strain and improves forward head posture',
    bodyArea: ['Neck'],
    difficulty: 'beginner',
    duration: 5,
    sets: 3,
    reps: 10,
    instructions: [
      'Sit or stand tall',
      'Gently tuck chin toward chest',
      'Create a "double chin" appearance',
      'Hold for 3 seconds and relax'
    ],
    tips: [
      'Keep eyes looking forward',
      'Don\'t force the movement',
      'Can be done frequently throughout the day'
    ],
    thumbnailUrl: '/exercises/chin-tucks.jpg',
    category: 'Neck'
  },
  {
    id: '6',
    title: 'Ankle Alphabet',
    description: 'Improves ankle mobility after sprain or injury',
    bodyArea: ['Ankle'],
    difficulty: 'beginner',
    duration: 8,
    sets: 1,
    reps: 26,
    instructions: [
      'Sit comfortably with leg extended',
      'Trace the alphabet with your big toe',
      'Move ankle through full range of motion',
      'Repeat with other ankle'
    ],
    tips: [
      'Move slowly and deliberately',
      'Don\'t force painful movements',
      'Great for ankle rehabilitation'
    ],
    thumbnailUrl: '/exercises/ankle-alphabet.jpg',
    category: 'Lower Body'
  },
  {
    id: '7',
    title: 'Wrist Extension Stretch',
    description: 'Stretches forearm muscles to relieve tennis elbow pain',
    bodyArea: ['Wrist', 'Forearm'],
    difficulty: 'beginner',
    duration: 6,
    sets: 3,
    reps: 1,
    instructions: [
      'Extend arm with palm facing down',
      'Use other hand to gently bend wrist down',
      'Hold for 30 seconds',
      'Repeat on other side'
    ],
    tips: [
      'Should feel a gentle stretch, not pain',
      'Breathe deeply during stretch',
      'Don\'t bounce the stretch'
    ],
    thumbnailUrl: '/exercises/wrist-stretch.jpg',
    category: 'Upper Body'
  },
  {
    id: '8',
    title: 'Glute Bridges',
    description: 'Strengthens glutes and hamstrings while supporting lower back',
    bodyArea: ['Hips', 'Glutes', 'Lower Back'],
    difficulty: 'intermediate',
    duration: 12,
    sets: 3,
    reps: 12,
    instructions: [
      'Lie on back with knees bent and feet flat',
      'Lift hips off the floor until body forms straight line',
      'Squeeze glutes at the top',
      'Lower back down slowly'
    ],
    tips: [
      'Don\'t arch your back',
      'Keep core engaged throughout',
      'Focus on glute muscles doing the work'
    ],
    thumbnailUrl: '/exercises/glute-bridges.jpg',
    category: 'Core Stability'
  }
]
