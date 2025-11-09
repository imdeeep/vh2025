export interface Skill {
  id: string
  name: string
  description: string
  level: "beginner" | "intermediate" | "advanced"
  icon: string
  progress: number
  completedLessons: number
  totalLessons: number
  category: string
}

export interface Roadmap {
  id: string
  name: string
  description: string
  skills: Skill[]
  completionPercentage: number
  estimatedHours: number
}

export interface UserProgress {
  totalXP: number
  level: number
  streak: number
  lessonsCompleted: number
  skillsMastered: number
}

export interface LeaderboardUser {
  id: string
  username: string
  avatar: string
  xp: number
  level: number
  rank: number
}

export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  icon: string
  rating: number
  students: number
  duration: string
  level: "beginner" | "intermediate" | "advanced"
  price: number
}

export interface Challenge {
  id: string
  title: string
  description: string
  icon: string
  difficulty: "easy" | "medium" | "hard"
  rewards: number
  participants: number
  timeLimit: string
  status: "active" | "completed" | "upcoming"
}

export interface CommunityPost {
  id: string
  author: string
  avatar: string
  title: string
  content: string
  category: string
  replies: number
  likes: number
  timestamp: string
}

export const SKILLS: Skill[] = [
  {
    id: "1",
    name: "React Fundamentals",
    description: "Learn core React concepts and component patterns",
    level: "beginner",
    icon: "⚛️",
    progress: 75,
    completedLessons: 15,
    totalLessons: 20,
    category: "Frontend",
  },
  {
    id: "2",
    name: "TypeScript Mastery",
    description: "Master type systems and advanced TypeScript patterns",
    level: "intermediate",
    icon: "📘",
    progress: 45,
    completedLessons: 9,
    totalLessons: 20,
    category: "Languages",
  },
  {
    id: "3",
    name: "Next.js Advanced",
    description: "Build production-ready applications with Next.js",
    level: "advanced",
    icon: "⚡",
    progress: 30,
    completedLessons: 6,
    totalLessons: 20,
    category: "Frontend",
  },
  {
    id: "4",
    name: "CSS & Design Systems",
    description: "Create scalable design systems with modern CSS",
    level: "intermediate",
    icon: "🎨",
    progress: 60,
    completedLessons: 12,
    totalLessons: 20,
    category: "Frontend",
  },
  {
    id: "5",
    name: "Node.js & Express",
    description: "Build scalable backend applications",
    level: "intermediate",
    icon: "🟢",
    progress: 35,
    completedLessons: 7,
    totalLessons: 20,
    category: "Backend",
  },
  {
    id: "6",
    name: "Database Design",
    description: "Learn SQL and database optimization",
    level: "intermediate",
    icon: "🗄️",
    progress: 50,
    completedLessons: 10,
    totalLessons: 20,
    category: "Backend",
  },
  {
    id: "7",
    name: "GraphQL APIs",
    description: "Master modern API development with GraphQL",
    level: "advanced",
    icon: "⬥",
    progress: 20,
    completedLessons: 4,
    totalLessons: 20,
    category: "Backend",
  },
  {
    id: "8",
    name: "Testing & QA",
    description: "Write tests and ensure code quality",
    level: "intermediate",
    icon: "✅",
    progress: 65,
    completedLessons: 13,
    totalLessons: 20,
    category: "DevOps",
  },
]

export const ROADMAPS: Roadmap[] = [
  {
    id: "1",
    name: "Frontend Developer",
    description: "Complete path to becoming a frontend expert",
    skills: SKILLS.slice(0, 4),
    completionPercentage: 57,
    estimatedHours: 120,
  },
  {
    id: "2",
    name: "Full Stack Developer",
    description: "Learn frontend and backend technologies",
    skills: SKILLS.slice(0, 7),
    completionPercentage: 40,
    estimatedHours: 240,
  },
  {
    id: "3",
    name: "Backend Developer",
    description: "Master server-side development and databases",
    skills: SKILLS.slice(4, 8),
    completionPercentage: 38,
    estimatedHours: 160,
  },
]

export const COURSES: Course[] = [
  {
    id: "1",
    title: "React Mastery 2024",
    description: "Complete guide to building modern React applications",
    instructor: "John Developer",
    icon: "⚛️",
    rating: 4.8,
    students: 12450,
    duration: "40 hours",
    level: "beginner",
    price: 49.99,
  },
  {
    id: "2",
    title: "Advanced TypeScript Patterns",
    description: "Unlock the power of TypeScript with advanced patterns",
    instructor: "Jane TypeScript",
    icon: "📘",
    rating: 4.9,
    students: 8320,
    duration: "30 hours",
    level: "advanced",
    price: 59.99,
  },
  {
    id: "3",
    title: "Next.js Full Stack Masterclass",
    description: "Build full-stack applications with Next.js 14",
    instructor: "Code Master",
    icon: "⚡",
    rating: 4.7,
    students: 15680,
    duration: "50 hours",
    level: "intermediate",
    price: 79.99,
  },
  {
    id: "4",
    title: "System Design for Scale",
    description: "Learn how to design systems that scale",
    instructor: "Arch Expert",
    icon: "🏗️",
    rating: 4.9,
    students: 5230,
    duration: "45 hours",
    level: "advanced",
    price: 89.99,
  },
  {
    id: "5",
    title: "Web Performance Optimization",
    description: "Master performance tuning and optimization",
    instructor: "Speed Ninja",
    icon: "🚀",
    rating: 4.6,
    students: 9870,
    duration: "25 hours",
    level: "intermediate",
    price: 39.99,
  },
]

export const CHALLENGES: Challenge[] = [
  {
    id: "1",
    title: "React Component Challenge",
    description: "Build a complex interactive component",
    icon: "⚛️",
    difficulty: "medium",
    rewards: 500,
    participants: 2340,
    timeLimit: "7 days",
    status: "active",
  },
  {
    id: "2",
    title: "TypeScript Type Challenge",
    description: "Master advanced TypeScript types",
    icon: "📘",
    difficulty: "hard",
    rewards: 1000,
    participants: 1240,
    timeLimit: "14 days",
    status: "active",
  },
  {
    id: "3",
    title: "Algorithm Sprint",
    description: "Solve 10 coding problems",
    icon: "🧩",
    difficulty: "medium",
    rewards: 750,
    participants: 3450,
    timeLimit: "3 days",
    status: "active",
  },
  {
    id: "4",
    title: "Design System Creation",
    description: "Build a complete design system",
    icon: "🎨",
    difficulty: "hard",
    rewards: 1500,
    participants: 890,
    timeLimit: "21 days",
    status: "upcoming",
  },
]

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "1",
    author: "ReactFan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ReactFan",
    title: "Best practices for state management in 2024",
    content: "Let's discuss the latest trends in state management. What are you using?",
    category: "React",
    replies: 45,
    likes: 234,
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    author: "TypeScriptLover",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TypeScriptLover",
    title: "Advanced TypeScript patterns",
    content: "Share your favorite TypeScript patterns and tricks!",
    category: "TypeScript",
    replies: 32,
    likes: 189,
    timestamp: "5 hours ago",
  },
  {
    id: "3",
    author: "NextJsExpert",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NextJsExpert",
    title: "Next.js 14 vs Remix: Which one?",
    content: "Comparing frameworks for full-stack development",
    category: "Next.js",
    replies: 78,
    likes: 456,
    timestamp: "1 day ago",
  },
  {
    id: "4",
    author: "CSSWizard",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CSSWizard",
    title: "CSS tricks nobody talks about",
    content: "Share lesser-known CSS hacks and tips",
    category: "CSS",
    replies: 91,
    likes: 567,
    timestamp: "2 days ago",
  },
]

export const USER_PROGRESS: UserProgress = {
  totalXP: 4250,
  level: 7,
  streak: 12,
  lessonsCompleted: 42,
  skillsMastered: 2,
}

export const LEADERBOARD: LeaderboardUser[] = [
  {
    id: "1",
    username: "CodeMaster",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CodeMaster",
    xp: 12450,
    level: 15,
    rank: 1,
  },
  {
    id: "2",
    username: "DevNinja",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DevNinja",
    xp: 11200,
    level: 14,
    rank: 2,
  },
  {
    id: "3",
    username: "ReactRocket",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ReactRocket",
    xp: 10890,
    level: 13,
    rank: 3,
  },
  {
    id: "4",
    username: "TypeScriptTiger",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TypeScriptTiger",
    xp: 9750,
    level: 12,
    rank: 4,
  },
  {
    id: "5",
    username: "WebWizard",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=WebWizard",
    xp: 8900,
    level: 11,
    rank: 5,
  },
  {
    id: "6",
    username: "JavaScriptJumper",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JavaScriptJumper",
    xp: 8450,
    level: 10,
    rank: 6,
  },
  {
    id: "7",
    username: "HTMLHero",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=HTMLHero",
    xp: 7890,
    level: 9,
    rank: 7,
  },
  {
    id: "8",
    username: "CSSCrusader",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CSSCrusader",
    xp: 7340,
    level: 8,
    rank: 8,
  },
]
