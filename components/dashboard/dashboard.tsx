"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import Header from "./header"
import Sidebar from "./sidebar"
import MainContent from "./main-content"

export default function Dashboard() {
  const [currentPage, setCurrentPage] = useState("overview")
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <MainContent currentPage={currentPage} />
      </div>
    </div>
  )
}
