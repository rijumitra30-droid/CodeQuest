"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function DailyChallenge() {
  const dailyChallenges = [
    { day: "MON", challenge: "Arrays & Sorting", reward: 50, difficulty: "Medium" },
    { day: "WED", challenge: "Linked Lists", reward: 75, difficulty: "Hard" },
    { day: "FRI", challenge: "Dynamic Programming", reward: 100, difficulty: "Expert" },
  ]

  return (
    <div className="space-y-4">
      <h3 className="font-gaming text-xl text-primary glow-text">📅 DAILY CHALLENGES</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {dailyChallenges.map((challenge) => (
          <Card key={challenge.day} className="pixel-border bg-card/50 p-4 glow-accent">
            <div className="text-right text-xs text-accent font-pixel mb-2">{challenge.day}</div>
            <h4 className="font-pixel text-sm text-primary mb-2">{challenge.challenge}</h4>
            <p className="text-xs text-muted mb-3">Difficulty: {challenge.difficulty}</p>
            <div className="flex items-center justify-between">
              <span className="text-accent font-bold text-sm">+{challenge.reward} XP</span>
              <Button className="pixel-border bg-accent text-accent-foreground hover:bg-accent/90 text-xs py-1 px-2 font-pixel">
                START
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
