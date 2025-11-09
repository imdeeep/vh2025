"use client"

import OverviewPage from "./pages/overview-page"
import SkillsPage from "./pages/skills-page"
import RoadmapsPage from "./pages/roadmaps-page"
import GenerateRoadmapPage from "./pages/generate-roadmap-page"
import LeaderboardPage from "./pages/leaderboard-page"
import CoursesPage from "./pages/courses-page"
import ChallengesPage from "./pages/challenges-page"
import CommunityPage from "./pages/community-page"
import ProfilePage from "./pages/profile-page"

interface MainContentProps {
  currentPage: string
  onPageChange?: (page: string) => void
}

export default function MainContent({ currentPage, onPageChange }: MainContentProps) {
  return (
    <main className="flex-1 overflow-y-auto bg-background">
      {currentPage === "overview" && <OverviewPage />}
      {currentPage === "skills" && <SkillsPage />}
      {currentPage === "roadmaps" && <RoadmapsPage onNavigate={onPageChange} />}
      {currentPage === "generate-roadmap" && <GenerateRoadmapPage />}
      {currentPage === "leaderboard" && <LeaderboardPage />}
      {currentPage === "courses" && <CoursesPage />}
      {currentPage === "challenges" && <ChallengesPage />}
      {currentPage === "community" && <CommunityPage />}
      {currentPage === "profile" && <ProfilePage />}
    </main>
  )
}
