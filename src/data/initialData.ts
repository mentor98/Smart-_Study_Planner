import { UserProfile, Subject, Assignment, Exam, StudySession, Note, Flashcard, FileItem, Achievement } from '../types';

export const initialProfile: UserProfile = {
  id: 'usr_001',
  fullName: 'Alex Morgan',
  email: 'alex.morgan@university.edu',
  school: 'Stanford University',
  department: 'Computer Science & STEM',
  level: 'Undergraduate (Year 3)',
  semester: 'Fall 2026',
  profilePicture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  timeZone: 'America/Los_Angeles (GMT-7)',
  preferredLanguage: 'English',
  preferredStudyHours: '08:00 AM - 09:00 PM',
  maxStudyHoursPerDay: 6,
  breakDurationMinutes: 15,
  sleepHours: '11:00 PM - 07:00 AM',
  weekendAvailability: true,
  xp: 2450,
  coins: 380,
  levelRank: 5,
  streakDays: 8,
  planType: 'Premium Monthly'
};

export const initialSubjects: Subject[] = [
  {
    id: 'sub_cs101',
    name: 'Algorithms & Data Structures',
    code: 'CS 201',
    color: '#3b82f6', // blue
    iconName: 'Code',
    teacherName: 'Prof. Alan Turing',
    semester: 'Fall 2026',
    credits: 4,
    priorityLevel: 'High',
    targetGrade: 'A',
    weakTopicCount: 2
  },
  {
    id: 'sub_math301',
    name: 'Linear Algebra & Calculus III',
    code: 'MATH 301',
    color: '#8b5cf6', // purple
    iconName: 'Calculator',
    teacherName: 'Dr. Katherine Johnson',
    semester: 'Fall 2026',
    credits: 4,
    priorityLevel: 'High',
    targetGrade: 'A-',
    weakTopicCount: 3
  },
  {
    id: 'sub_phys201',
    name: 'Quantum Physics I',
    code: 'PHYS 201',
    color: '#06b6d4', // cyan
    iconName: 'Atom',
    teacherName: 'Dr. Richard Feynman',
    semester: 'Fall 2026',
    credits: 3,
    priorityLevel: 'Medium',
    targetGrade: 'B+',
    weakTopicCount: 1
  },
  {
    id: 'sub_chem102',
    name: 'Organic Chemistry & Synthesis',
    code: 'CHEM 102',
    color: '#10b981', // emerald
    iconName: 'FlaskConical',
    teacherName: 'Prof. Marie Curie',
    semester: 'Fall 2026',
    credits: 3,
    priorityLevel: 'Medium',
    targetGrade: 'A',
    weakTopicCount: 0
  }
];

export const initialAssignments: Assignment[] = [
  {
    id: 'asg_1',
    title: 'Red-Black Trees & Graph Algorithms Implementation',
    subjectId: 'sub_cs101',
    description: 'Implement self-balancing BST and Dijkstra shortest path algorithm with standard unit tests.',
    deadline: '2026-08-08T23:59:00',
    priority: 'High',
    estimatedHours: 4,
    completionPercentage: 60,
    status: 'In Progress',
    attachmentName: 'HW3_Graph_Spec.pdf',
    createdAt: '2026-08-01'
  },
  {
    id: 'asg_2',
    title: 'Eigenvalues & Vector Space Proofs Problem Set',
    subjectId: 'sub_math301',
    description: 'Solve questions 1 through 12 on Gram-Schmidt process and matrix diagonalization.',
    deadline: '2026-08-10T17:00:00',
    priority: 'High',
    estimatedHours: 3,
    completionPercentage: 20,
    status: 'In Progress',
    createdAt: '2026-08-02'
  },
  {
    id: 'asg_3',
    title: 'Schrödinger Wave Equation Simulation Report',
    subjectId: 'sub_phys201',
    description: 'Submit 5-page lab document with Python plot attachments of particle in a 1D potential well.',
    deadline: '2026-08-14T23:59:00',
    priority: 'Medium',
    estimatedHours: 5,
    completionPercentage: 0,
    status: 'Pending',
    createdAt: '2026-08-03'
  },
  {
    id: 'asg_4',
    title: 'Electrophilic Addition Mechanism Essay',
    subjectId: 'sub_chem102',
    description: 'Detail Markovnikov addition mechanisms for alkenes and alkynes.',
    deadline: '2026-08-04T12:00:00',
    priority: 'Low',
    estimatedHours: 2,
    completionPercentage: 100,
    status: 'Completed',
    createdAt: '2026-07-28'
  }
];

export const initialExams: Exam[] = [
  {
    id: 'ex_1',
    name: 'CS 201 Midterm Examination',
    subjectId: 'sub_cs101',
    date: '2026-08-15',
    time: '10:00 AM',
    location: 'Turing Hall, Room 402',
    difficulty: 'Hard',
    topics: ['Dynamic Programming', 'Graph Theory', 'Heap Sort', 'Asymptotic Complexity'],
    studyHoursNeeded: 12,
    hoursCompleted: 7,
    preparationProgress: 58
  },
  {
    id: 'ex_2',
    name: 'Linear Algebra Exam #2',
    subjectId: 'sub_math301',
    date: '2026-08-20',
    time: '02:00 PM',
    location: 'Science Building B, Rm 101',
    difficulty: 'Extreme',
    topics: ['Vector Spaces', 'Eigenvalues', 'Singular Value Decomposition', 'Inner Product Spaces'],
    studyHoursNeeded: 15,
    hoursCompleted: 4,
    preparationProgress: 27
  },
  {
    id: 'ex_3',
    name: 'Quantum Physics Lab Quiz',
    subjectId: 'sub_phys201',
    date: '2026-08-25',
    time: '09:00 AM',
    location: 'Physics Lab 3',
    difficulty: 'Moderate',
    topics: ['Wave-Particle Duality', 'Heisenberg Uncertainty', 'Particle in a Box'],
    studyHoursNeeded: 8,
    hoursCompleted: 3,
    preparationProgress: 38
  }
];

export const initialStudySessions: StudySession[] = [
  {
    id: 'ss_1',
    day: 'Today',
    timeSlot: '08:30 AM - 10:00 AM',
    subjectId: 'sub_cs101',
    topic: 'Graph Algorithms & Dijkstra Coding',
    type: 'Assignment Work',
    durationMinutes: 90,
    priority: 'High',
    completed: true,
    notes: 'Finished Dijkstra priority queue implementation.'
  },
  {
    id: 'ss_2',
    day: 'Today',
    timeSlot: '10:15 AM - 11:15 AM',
    subjectId: 'sub_math301',
    topic: 'Eigenvectors & Gram-Schmidt Method',
    type: 'Deep Study',
    durationMinutes: 60,
    priority: 'High',
    completed: false
  },
  {
    id: 'ss_3',
    day: 'Today',
    timeSlot: '01:30 PM - 02:30 PM',
    subjectId: 'sub_phys201',
    topic: 'Wave Function Normalization & Energy Levels',
    type: 'Revision',
    durationMinutes: 60,
    priority: 'Medium',
    completed: false
  },
  {
    id: 'ss_4',
    day: 'Today',
    timeSlot: '03:00 PM - 04:00 PM',
    subjectId: 'sub_cs101',
    topic: 'Dynamic Programming Practice Problems',
    type: 'Practice Questions',
    durationMinutes: 60,
    priority: 'High',
    completed: false
  },
  {
    id: 'ss_5',
    day: 'Tomorrow',
    timeSlot: '09:00 AM - 10:30 AM',
    subjectId: 'sub_math301',
    topic: 'Linear Transformation Proofs',
    type: 'Exam Prep',
    durationMinutes: 90,
    priority: 'High',
    completed: false
  }
];

export const initialNotes: Note[] = [
  {
    id: 'note_1',
    title: 'Graph Traversal Algorithms & Shortest Path',
    subjectId: 'sub_cs101',
    folder: 'Lecture Notes',
    content: `# Graph Traversal: BFS vs DFS & Dijkstra Algorithm

## 1. Breadth-First Search (BFS)
- Uses a Queue (FIFO).
- Finds shortest path in unweighted graphs.
- Time Complexity: O(V + E) where V = vertices, E = edges.

## 2. Dijkstra's Shortest Path Algorithm
- Solves single-source shortest path problem on weighted non-negative edge graphs.
- Min-Priority Queue implementation yields O((V + E) log V) runtime.
- Core relaxation formula:
  \`if (dist[u] + weight(u, v) < dist[v]) dist[v] = dist[u] + weight(u, v)\`

## Key Takeaways
- Always verify no negative edge weights exist before calling Dijkstra.
- Use Fibonacci Heap for theoretical O(E + V log V) time.`,
    tags: ['algorithms', 'graphs', 'dijkstra', 'exam-prep'],
    createdAt: '2026-08-02',
    updatedAt: '2026-08-04',
    aiSummary: 'Covers BFS and Dijkstra shortest path algorithm with time complexity analysis and min-priority queue optimization formulas.',
    keyConcepts: ['BFS Queue Traversal', 'Dijkstra Edge Relaxation', 'Min-Priority Queue Optimization'],
    formulas: ['dist[v] = min(dist[v], dist[u] + weight(u,v))'],
    simplifiedExplanation: 'Dijkstra finds the fastest road between two cities by prioritizing the closest explored intersection step-by-step.'
  },
  {
    id: 'note_2',
    title: 'Eigenvalues, Eigenvectors & Diagonalization',
    subjectId: 'sub_math301',
    folder: 'Homework Drafts',
    content: `# Linear Algebra: Spectral Theorem & Diagonalization

## Characteristic Equation
To calculate eigenvalues λ for matrix A:
det(A - λI) = 0

## Eigenvectors Calculation
Substitute λ back into (A - λI)x = 0 to solve for non-zero vector x.

## Matrix Diagonalization
A = P D P^(-1)
Where P contains eigenvectors as columns and D is a diagonal matrix of eigenvalues.`,
    tags: ['linear-algebra', 'matrices', 'math'],
    createdAt: '2026-08-03',
    updatedAt: '2026-08-03'
  }
];

export const initialFlashcards: Flashcard[] = [
  {
    id: 'fc_1',
    subjectId: 'sub_cs101',
    deckName: 'CS 201 Midterm Master Deck',
    front: 'What is the worst-case time complexity of QuickSort without random pivot?',
    back: 'O(N^2) when the array is already sorted or reverse sorted.',
    category: 'Algorithms',
    difficultyRating: 'Good',
    lastReviewed: '2026-08-03'
  },
  {
    id: 'fc_2',
    subjectId: 'sub_cs101',
    deckName: 'CS 201 Midterm Master Deck',
    front: 'What property makes a Binary Search Tree a Red-Black Tree?',
    back: '1. Nodes are Red or Black.\n2. Root & leaves (NIL) are Black.\n3. Red nodes have Black children.\n4. Every simple path from a node to descendant leaves has equal Black height.',
    category: 'Data Structures',
    difficultyRating: 'Hard',
    lastReviewed: '2026-08-02'
  },
  {
    id: 'fc_3',
    subjectId: 'sub_math301',
    deckName: 'Linear Algebra Core Concepts',
    front: 'How do you test if a matrix A is diagonalizable?',
    back: 'Matrix A of size n×n is diagonalizable if and only if it has n linearly independent eigenvectors.',
    category: 'Linear Algebra',
    difficultyRating: 'Easy',
    lastReviewed: '2026-08-04'
  },
  {
    id: 'fc_4',
    subjectId: 'sub_phys201',
    deckName: 'Quantum Fundamentals',
    front: 'State Heisenberg Uncertainty Principle for position and momentum.',
    back: 'Δx · Δp ≥ ℏ / 2 where ℏ = h / (2π). Position and momentum cannot both be precisely measured simultaneously.',
    category: 'Physics',
    difficultyRating: 'Good'
  }
];

export const initialFiles: FileItem[] = [
  {
    id: 'file_1',
    name: 'CS201_Syllabus_Fall2026.pdf',
    subjectId: 'sub_cs101',
    sizeBytes: 1240000,
    type: 'PDF',
    uploadDate: '2026-08-01'
  },
  {
    id: 'file_2',
    name: 'HW3_Graph_Algorithms_Spec.pdf',
    subjectId: 'sub_cs101',
    sizeBytes: 3450000,
    type: 'PDF',
    uploadDate: '2026-08-02'
  },
  {
    id: 'file_3',
    name: 'Linear_Algebra_Lecture_Slides_5.pptx',
    subjectId: 'sub_math301',
    sizeBytes: 8900000,
    type: 'PowerPoint',
    uploadDate: '2026-08-03'
  }
];

export const initialAchievements: Achievement[] = [
  {
    id: 'ach_1',
    title: 'First Step',
    description: 'Complete your first study session of the day',
    icon: 'Zap',
    unlocked: true,
    unlockedAt: '2026-08-01',
    xpReward: 100,
    coinReward: 20
  },
  {
    id: 'ach_2',
    title: '7-Day Streak',
    description: 'Maintain study activity for 7 consecutive days',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-08-04',
    xpReward: 500,
    coinReward: 100
  },
  {
    id: 'ach_3',
    title: 'Focus Master',
    description: 'Log 10 hours of focused Pomodoro study time',
    icon: 'Target',
    unlocked: false,
    xpReward: 300,
    coinReward: 50
  },
  {
    id: 'ach_4',
    title: 'AI Productivity Pioneer',
    description: 'Generate an AI study schedule and summarize 3 notes',
    icon: 'Sparkles',
    unlocked: true,
    unlockedAt: '2026-08-03',
    xpReward: 400,
    coinReward: 80
  },
  {
    id: 'ach_5',
    title: 'Exam Crusher',
    description: 'Reach 100% preparation progress for any upcoming examination',
    icon: 'Trophy',
    unlocked: false,
    xpReward: 1000,
    coinReward: 200
  }
];
