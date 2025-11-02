"use client"

import { useState } from "react"
import { LoginScreen } from "@/components/auth/login-screen"
import { Dashboard } from "@/components/dashboard/dashboard"
import { GameInterface } from "@/components/game/game-interface"
import { LevelsBrowser } from "@/components/levels/levels-browser"
import { Leaderboard } from "@/components/leaderboard/leaderboard"
import { Button } from "@/components/ui/button"

type Page = "home" | "game" | "levels" | "leaderboard"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState<Page>("home")
  const [selectedLevel, setSelectedLevel] = useState(1)
  const [userXP, setUserXP] = useState(0)
  const [completedLevels, setCompletedLevels] = useState<number[]>([])
  const [selectedLanguage, setSelectedLanguage] = useState("python")

  const handleLevelComplete = (xp: number) => {
    setUserXP((prev) => prev + xp)
    setCompletedLevels((prev) => [...new Set([...prev, selectedLevel])])

    // Move to next level
    if (selectedLevel < 100) {
      setSelectedLevel((prev) => prev + 1)
    }
  }

  const handleSelectLevel = (levelNum: number) => {
    setSelectedLevel(levelNum)
    setCurrentPage("game")
  }

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950 font-pixel">
      {/* Header */}
      <header className="border-b-2 border-primary bg-card/80 backdrop-blur-sm sticky top-0 z-40 glow-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-bounce-hard">💻</span>
              <h1 className="text-xl font-gaming text-primary glow-text">CODEQUEST</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-accent text-sm animate-pulse-glow">⭐ XP:</span>
                <span className="text-primary font-bold text-sm glow-text">{userXP}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent text-sm animate-pulse-glow">🏆 LVL:</span>
                <span className="text-primary font-bold text-sm glow-text">{completedLevels.length}/100</span>
              </div>
              <Button
                onClick={() => setIsLoggedIn(false)}
                variant="outline"
                className="pixel-border text-xs py-1 px-2 hover-lift text-accent"
              >
                LOGOUT
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-primary/30 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-3 overflow-x-auto">
            <Button
              variant={currentPage === "home" ? "default" : "outline"}
              onClick={() => setCurrentPage("home")}
              className="gap-2 whitespace-nowrap pixel-border text-xs font-pixel hover-lift"
            >
              🏠 HOME
            </Button>
            <Button
              variant={currentPage === "game" ? "default" : "outline"}
              onClick={() => setCurrentPage("game")}
              className="gap-2 whitespace-nowrap pixel-border text-xs font-pixel hover-lift"
            >
              ▶️ PLAY
            </Button>
            <Button
              variant={currentPage === "levels" ? "default" : "outline"}
              onClick={() => setCurrentPage("levels")}
              className="gap-2 whitespace-nowrap pixel-border text-xs font-pixel hover-lift"
            >
              📋 LEVELS
            </Button>
            <Button
              variant={currentPage === "leaderboard" ? "default" : "outline"}
              onClick={() => setCurrentPage("leaderboard")}
              className="gap-2 whitespace-nowrap pixel-border text-xs font-pixel hover-lift"
            >
              📊 STATS
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === "home" && (
          <Dashboard
            selectedLevel={selectedLevel}
            completedLevels={completedLevels}
            userXP={userXP}
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
            onPlayClick={() => setCurrentPage("game")}
            onBrowseLevels={() => setCurrentPage("levels")}
          />
        )}

        {currentPage === "game" && (
          <GameInterface
            level={selectedLevel}
            language={selectedLanguage}
            userXP={userXP}
            onLevelComplete={handleLevelComplete}
            onBack={() => setCurrentPage("home")}
          />
        )}

        {currentPage === "levels" && (
          <LevelsBrowser
            completedLevels={completedLevels}
            currentLevel={selectedLevel}
            onSelectLevel={handleSelectLevel}
          />
        )}

        {currentPage === "leaderboard" && <Leaderboard userXP={userXP} completedLevels={completedLevels} />}
      </main>
    </div>
  )
}
