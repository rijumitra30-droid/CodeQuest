"use client"

import { Card } from "@/components/ui/card"

interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  unlocked: boolean
  progress: number
}

interface AchievementsPanelProps {
  completedLevels: number[]
  userXP: number
}

export function AchievementsPanel({ completedLevels, userXP }: AchievementsPanelProps) {
  const achievements: Achievement[] = [
    {
      id: "first_step",
      name: "FIRST STEP",
      description: "Complete Level 1",
      icon: "👣",
      unlocked: completedLevels.length > 0,
      progress: completedLevels.length > 0 ? 100 : 0,
    },
    {
      id: "quarter_master",
      name: "QUARTER MASTER",
      description: "Complete 25 Levels",
      icon: "⭐",
      unlocked: completedLevels.length >= 25,
      progress: Math.min((completedLevels.length / 25) * 100, 100),
    },
    {
      id: "halfway_hero",
      name: "HALFWAY HERO",
      description: "Complete 50 Levels",
      icon: "🦸",
      unlocked: completedLevels.length >= 50,
      progress: Math.min((completedLevels.length / 50) * 100, 100),
    },
    {
      id: "master_coder",
      name: "MASTER CODER",
      description: "Complete All 100 Levels",
      icon: "👑",
      unlocked: completedLevels.length === 100,
      progress: (completedLevels.length / 100) * 100,
    },
    {
      id: "xp_collector",
      name: "XP COLLECTOR",
      description: "Earn 1000+ XP",
      icon: "💰",
      unlocked: userXP >= 1000,
      progress: Math.min((userXP / 1000) * 100, 100),
    },
    {
      id: "speedrunner",
      name: "SPEEDRUNNER",
      description: "Complete 5 Levels in One Session",
      icon: "⚡",
      unlocked: false,
      progress: 0,
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="font-gaming text-xl text-primary glow-text">🏆 ACHIEVEMENTS</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            className={`pixel-border p-4 text-center transition-all ${
              achievement.unlocked ? "glow-primary bg-primary/10" : "bg-card/50 opacity-50"
            }`}
          >
            <div className="text-4xl mb-2">{achievement.icon}</div>
            <h4 className="font-pixel text-sm text-primary mb-1">{achievement.name}</h4>
            <p className="text-xs text-muted mb-3">{achievement.description}</p>
            <div className="bg-card/50 h-2 rounded-full overflow-hidden pixel-border">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                style={{ width: `${achievement.progress}%` }}
              />
            </div>
            <p className="text-xs text-muted mt-2">{Math.round(achievement.progress)}%</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
