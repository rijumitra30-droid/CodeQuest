"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { AchievementsPanel } from "@/components/features/achievements-panel"
import { DailyChallenge } from "@/components/features/daily-challenge"

interface DashboardProps {
  selectedLevel: number
  completedLevels: number[]
  userXP: number
  selectedLanguage: string
  onLanguageChange: (lang: string) => void
  onPlayClick: () => void
  onBrowseLevels: () => void
}

const LANGUAGES = [
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
  { value: "cpp", label: "C++" },
  { value: "java", label: "Java" },
  { value: "csharp", label: "C#" },
  { value: "c", label: "C" },
  { value: "go", label: "Go" },
]

export function Dashboard({
  selectedLevel,
  completedLevels,
  userXP,
  selectedLanguage,
  onLanguageChange,
  onPlayClick,
  onBrowseLevels,
}: DashboardProps) {
  const progressPercent = (completedLevels.length / 100) * 100

  return (
    <div className="space-y-6 font-pixel">
      <div className="bg-gradient-to-r from-primary to-accent rounded-sm p-8 text-primary-foreground pixel-border glow-primary">
        <h2 className="text-3xl font-gaming glow-text mb-2">WELCOME TO CODEQUEST</h2>
        <p className="text-sm mb-4 animate-bounce-hard">
          Master Data Structures & Algorithms through 100 progressive levels
        </p>
        <div className="flex gap-4 flex-wrap">
          <Button
            onClick={onPlayClick}
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 pixel-border font-pixel text-xs hover-lift"
          >
            ▶️ START PLAYING
          </Button>
          <Button
            onClick={onBrowseLevels}
            className="pixel-border border-primary-foreground text-primary-foreground hover:bg-primary-foreground/20 bg-transparent font-pixel text-xs hover-lift"
          >
            📋 BROWSE LEVELS
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border-primary/30 pixel-border glow-primary hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-xs font-pixel mb-1">▶ CURRENT LEVEL</p>
              <p className="text-3xl font-gaming text-primary glow-text">{selectedLevel}</p>
            </div>
            <span className="text-3xl animate-bounce-hard">🎯</span>
          </div>
        </Card>

        <Card
          className="p-6 bg-card border-accent/30 pixel-border hover-lift"
          style={{ boxShadow: "0 0 20px rgba(255, 0, 110, 0.3)" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-xs font-pixel mb-1">▶ TOTAL XP</p>
              <p className="text-3xl font-gaming text-accent" style={{ textShadow: "0 0 10px rgba(255, 0, 110, 0.8)" }}>
                {userXP}
              </p>
            </div>
            <span className="text-3xl animate-pulse-glow">⚡</span>
          </div>
        </Card>

        <Card className="p-6 bg-card border-primary/30 pixel-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-xs font-pixel mb-1">▶ COMPLETED</p>
              <p className="text-3xl font-gaming text-primary glow-text">{completedLevels.length}/100</p>
            </div>
            <span className="text-3xl animate-float">📚</span>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-card border-primary/30 pixel-border glow-primary">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-gaming text-primary glow-text text-sm">DSA MASTERY PROGRESS</h3>
            <Badge className="bg-primary text-primary-foreground pixel-border font-pixel text-xs">
              {progressPercent.toFixed(0)}%
            </Badge>
          </div>
          <Progress value={progressPercent} className="h-3" />
          <p className="text-xs text-muted font-pixel">
            Complete all 100 levels to master Data Structures & Algorithms
          </p>
        </div>
      </Card>

      <Card
        className="p-6 bg-card border-accent/30 pixel-border hover-lift"
        style={{ boxShadow: "0 0 20px rgba(255, 0, 110, 0.3)" }}
      >
        <div className="space-y-3">
          <h3 className="font-gaming text-accent text-sm" style={{ textShadow: "0 0 10px rgba(255, 0, 110, 0.8)" }}>
            SELECT YOUR LANGUAGE
          </h3>
          <Select value={selectedLanguage} onValueChange={onLanguageChange}>
            <SelectTrigger className="bg-input border-primary/50 text-foreground pixel-border font-pixel text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-primary pixel-border">
              {LANGUAGES.map((lang) => (
                <SelectItem key={lang.value} value={lang.value} className="text-foreground font-pixel text-xs">
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted font-pixel">
            All code examples will be in {LANGUAGES.find((l) => l.value === selectedLanguage)?.label}
          </p>
        </div>
      </Card>

      <DailyChallenge />
      <AchievementsPanel completedLevels={completedLevels} userXP={userXP} />
    </div>
  )
}
