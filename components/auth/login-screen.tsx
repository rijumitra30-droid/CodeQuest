"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { EpicLoadingScreen } from "@/components/loading/epic-loading-screen"
import { WelcomeAnimation } from "@/components/animations/welcome-animation"

const MOCK_CREDENTIALS = {
  username: "User123",
  password: "password12345",
}

interface LoginScreenProps {
  onLoginSuccess: () => void
}

export function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 800))

    if (username === MOCK_CREDENTIALS.username && password === MOCK_CREDENTIALS.password) {
      setShowWelcome(true)
      await new Promise((resolve) => setTimeout(resolve, 3500))
      onLoginSuccess()
    } else {
      setError("Invalid credentials! Try User123 / password12345")
      setUsername("")
      setPassword("")
    }

    setIsLoading(false)
  }

  if (showWelcome) {
    return <WelcomeAnimation />
  }

  if (isLoading) {
    return <EpicLoadingScreen />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950 relative overflow-hidden">
      {/* Particle background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="pixel-border bg-card/80 backdrop-blur-sm p-8 shadow-2xl glow-primary">
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="font-gaming text-2xl text-primary glow-text animate-pulse-glow mb-2">CODEQUEST</h1>
            <p className="text-accent text-sm font-pixel animate-bounce-hard">▶ LEVEL UP YOUR DSA ◀</p>
          </div>

          <div className="bg-card/50 pixel-border p-4 mb-6 space-y-2 text-xs font-pixel text-muted">
            <p className="text-primary glow-text">⚔️ MASTER DATA STRUCTURES & ALGORITHMS</p>
            <p className="text-accent">🎮 100 Levels • 7 Languages • Real Code Execution</p>
            <p className="text-foreground">🚀 Progress from Hello World to Advanced DSA</p>
            <p className="text-primary">⭐ Earn XP, Unlock Achievements, Join Leaderboards</p>
            <p className="text-accent">🏆 Complete All 100 Levels & Master DSA</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username Input */}
            <div>
              <label className="block text-primary text-xs font-pixel mb-2">► USERNAME</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pixel-border bg-input text-foreground px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card/50 text-sm font-pixel placeholder:text-muted"
                placeholder="User123"
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-accent text-xs font-pixel mb-2">► PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pixel-border bg-input text-foreground px-3 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-card/50 text-sm font-pixel placeholder:text-muted"
                placeholder="••••••••••"
                disabled={isLoading}
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="pixel-border border-destructive bg-destructive/10 px-3 py-2 text-destructive text-xs font-pixel animate-glitch">
                ✗ {error}
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full pixel-border bg-primary text-primary-foreground hover:bg-primary/90 font-pixel text-xs py-3 hover-lift glow-primary disabled:opacity-50"
            >
              {isLoading ? "▓▓ LOADING ▓▓" : "► START GAME ◄"}
            </Button>
          </form>

          {/* Helper Text */}
          <div className="mt-6 pt-4 border-t border-primary/30">
            <p className="text-muted text-xs font-pixel text-center leading-relaxed">
              Demo Mode
              <br />
              Use: <span className="text-primary">User123</span>
              <br />
              Pass: <span className="text-accent">password12345</span>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-muted text-xs font-pixel animate-pulse">⚡ Powered by CodeQuest ⚡</p>
        </div>
      </div>
    </div>
  )
}
