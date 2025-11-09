"use client"
import LoginPage from "@/components/auth/login-page"
import Dashboard from "@/components/dashboard/dashboard"
import { AuthProvider, useAuth } from "@/lib/auth-context"

function PageContent() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return <Dashboard />
}

export default function Home() {
  return (
    <AuthProvider>
      <PageContent />
    </AuthProvider>
  )
}
