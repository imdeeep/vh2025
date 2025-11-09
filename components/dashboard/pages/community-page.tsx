"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { COMMUNITY_POSTS } from "@/lib/data"

export default function CommunityPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const categories = ["all", "React", "TypeScript", "Next.js", "CSS"]

  const filteredPosts =
    selectedCategory === "all" ? COMMUNITY_POSTS : COMMUNITY_POSTS.filter((post) => post.category === selectedCategory)

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Community Forum</h1>
        <p className="text-muted-foreground">Connect with developers and share knowledge</p>
      </div>

      {/* Create Post Button */}
      <Button className="mb-8 bg-primary hover:bg-primary/90 text-primary-foreground glow w-full">
        + Create New Discussion
      </Button>

      {/* Category Filter */}
      <div className="mb-8 flex gap-3 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-semibold transition-all ${
              selectedCategory === category
                ? "bg-primary text-primary-foreground glow"
                : "bg-card border border-border text-foreground hover:border-primary/50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <Card
            key={post.id}
            className="glass border-border/50 p-6 hover:border-primary/50 transition-all cursor-pointer"
          >
            <div className="flex gap-4">
              <img src={post.avatar || "/placeholder.svg"} alt={post.author} className="w-12 h-12 rounded-full" />

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      by {post.author} • {post.timestamp}
                    </p>
                  </div>
                  <span className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full font-semibold">
                    {post.category}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4">{post.content}</p>

                <div className="flex gap-6 text-sm">
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <span>❤️</span>
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                    <span>💬</span>
                    <span>{post.replies} replies</span>
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
