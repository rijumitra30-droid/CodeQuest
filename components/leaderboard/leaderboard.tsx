"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LeaderboardProps {
  userXP: number
  completedLevels: number[]
}

// Mock leaderboard data
const MOCK_LEADERBOARD = [
  { rank: 1, username: "AlgoMaster", xp: 15420, levels: 85, avatar: "🥇" },
  { rank: 2, username: "CodeNinja", xp: 14890, levels: 82, avatar: "🥈" },
  { rank: 3, username: "DSAExpert", xp: 14250, levels: 80, avatar: "🥉" },
  { rank: 4, username: "ByteSlayer", xp: 13100, levels: 75, avatar: "⭐" },
  { rank: 5, username: "LogicPro", xp: 12340, levels: 70, avatar: "⭐" },
]

export function Leaderboard({ userXP, completedLevels }: LeaderboardProps) {
  const progressPercent = (completedLevels.length / 100) * 100

  return (
    <div className="space-y-6 font-pixel">
      <div>
        <h2 className="text-3xl font-gaming text-primary glow-text mb-2">STATS & RANKINGS</h2>
        <p className="text-muted text-sm">See how you compare with other learners</p>
      </div>

      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-input border-primary/30 pixel-border font-pixel text-xs">
          <TabsTrigger
            value="stats"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            📊 YOUR STATS
          </TabsTrigger>
          <TabsTrigger
            value="leaderboard"
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            🏆 LEADERBOARD
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-6 bg-gradient-to-br from-primary/20 to-primary/10 border-primary pixel-border glow-primary">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl animate-pulse-glow">⚡</span>
                <p className="text-muted text-sm font-pixel">TOTAL XP</p>
              </div>
              <p className="text-4xl font-gaming text-primary glow-text">{userXP}</p>
            </Card>

            <Card
              className="p-6 bg-gradient-to-br from-accent/20 to-accent/10 border-accent pixel-border"
              style={{ boxShadow: "0 0 20px rgba(255, 0, 110, 0.3)" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl animate-bounce-hard">🏆</span>
                <p className="text-muted text-sm font-pixel">LEVELS COMPLETED</p>
              </div>
              <p className="text-4xl font-gaming text-accent" style={{ textShadow: "0 0 10px rgba(255, 0, 110, 0.8)" }}>
                {completedLevels.length}/100
              </p>
            </Card>
          </div>

          <Card className="p-6 bg-card border-primary/30 pixel-border glow-primary">
            <h3 className="font-gaming text-primary glow-text mb-4 text-sm">PROGRESS TO MASTERY</h3>
            <Progress value={progressPercent} className="h-4 mb-2" />
            <p className="text-xs text-muted font-pixel">{progressPercent.toFixed(0)}% COMPLETE</p>
          </Card>

          <Card
            className="p-6 bg-card border-accent/30 pixel-border"
            style={{ boxShadow: "0 0 20px rgba(255, 0, 110, 0.3)" }}
          >
            <h3
              className="font-gaming text-accent mb-4 text-sm"
              style={{ textShadow: "0 0 10px rgba(255, 0, 110, 0.8)" }}
            >
              ACHIEVEMENT BADGES
            </h3>
            <div className="space-y-3">
              {completedLevels.length >= 10 && (
                <Badge className="bg-primary/50 border-primary pixel-border font-pixel text-xs">
                  🎯 FIRST 10 LEVELS
                </Badge>
              )}
              {completedLevels.length >= 25 && (
                <Badge className="bg-primary/50 border-primary pixel-border font-pixel text-xs">
                  💪 QUARTER WAY THERE
                </Badge>
              )}
              {completedLevels.length >= 50 && (
                <Badge className="bg-accent/50 border-accent pixel-border font-pixel text-xs">🔥 HALFWAY MASTER</Badge>
              )}
              {completedLevels.length >= 100 && (
                <Badge className="bg-primary/50 border-primary pixel-border font-pixel text-xs">👑 DSA MASTER</Badge>
              )}
              {completedLevels.length === 0 && (
                <p className="text-muted text-xs font-pixel">Complete levels to unlock badges!</p>
              )}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-3">
          {MOCK_LEADERBOARD.map((user) => (
            <Card
              key={user.rank}
              className="p-4 bg-card border-primary/30 pixel-border hover-lift hover:border-primary"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <span className="text-2xl animate-bounce-hard">{user.avatar}</span>
                  <div className="flex-1">
                    <h4 className="font-gaming text-foreground text-sm">{user.username}</h4>
                    <p className="text-xs text-muted">{user.levels} levels completed</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className="font-gaming text-accent text-sm"
                    style={{ textShadow: "0 0 10px rgba(255, 0, 110, 0.8)" }}
                  >
                    {user.xp} XP
                  </p>
                  <p className="text-xs text-muted font-pixel">RANK #{user.rank}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
