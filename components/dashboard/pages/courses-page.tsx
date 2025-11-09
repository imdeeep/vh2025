"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { COURSES } from "@/lib/data"

export default function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>("all")

  const filteredCourses = selectedLevel === "all" ? COURSES : COURSES.filter((course) => course.level === selectedLevel)

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Learning Courses</h1>
        <p className="text-muted-foreground">Explore curated courses to master new skills</p>
      </div>

      {/* Filter */}
      <div className="mb-8 flex gap-3 flex-wrap">
        {["all", "beginner", "intermediate", "advanced"].map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              selectedLevel === level
                ? "bg-primary text-primary-foreground glow"
                : "bg-card border border-border text-foreground hover:border-primary/50"
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Card
            key={course.id}
            className="glass border-border/50 overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            <div className="p-6">
              <div className="text-4xl mb-4">{course.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-2">{course.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Instructor</span>
                  <span className="text-foreground font-semibold">{course.instructor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rating</span>
                  <span className="text-yellow-400 font-semibold">★ {course.rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Students</span>
                  <span className="text-foreground font-semibold">{course.students.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="text-foreground font-semibold">{course.duration}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-2xl font-bold text-primary">${course.price}</span>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Enroll</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
