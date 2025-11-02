"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface LevelCompleteAnimationProps {
  level: number
  xpEarned: number
  totalXP: number
  onContinue: () => void
}

export function LevelCompleteAnimation({ level, xpEarned, totalXP, onContinue }: LevelCompleteAnimationProps) {
  const [showConfetti, setShowConfetti] = useState(false)
  const [showStats, setShowStats] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setShowConfetti(true), 200)
    const timer2 = setTimeout(() => setShowStats(true), 800)
    const timer3 = setTimeout(() => setShowButton(true), 1400)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 font-pixel">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: i % 2 === 0 ? "#00ff88" : "#ff006e",
                animationDelay: `${i * 0.05}s`,
                animation: `fall ${1.5 + Math.random()}s linear forwards`,
              }}
            />
          ))}
        </div>
      )}

      {/* Celebration Card */}
      <Card className="relative z-10 p-8 bg-gradient-to-br from-primary/20 via-card to-accent/20 border-primary pixel-border glow-primary text-center max-w-md">
        {/* Celebratory Emoji */}
        <div className="text-6xl mb-4 animate-bounce-hard">🎉</div>

        {/* Main Message */}
        <h2 className="text-3xl font-gaming text-primary glow-text mb-4">LEVEL {level} COMPLETE!</h2>

        {/* Stats Animation */}
        {showStats && (
          <div className="space-y-4 animate-fade-in mb-6">
            <div className="text-2xl text-accent font-bold">
              <span className="text-primary animate-pulse-glow">+{xpEarned}</span> XP
            </div>
            <div className="flex justify-center gap-4 text-xs">
              <div className="pixel-border bg-card/50 px-4 py-2">
                <div className="text-lg text-primary mb-1">⭐</div>
                <div>ACHIEVEMENT</div>
              </div>
              <div className="pixel-border bg-card/50 px-4 py-2">
                <div className="text-lg text-accent mb-1">🔥</div>
                <div>STREAK +1</div>
              </div>
            </div>
            <div className="text-xs text-muted">Total XP: {totalXP}</div>
          </div>
        )}

        {/* Continue Button */}
        {showButton && (
          <Button
            onClick={onContinue}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 pixel-border font-pixel text-xs py-3 hover-lift glow-primary animate-pulse-glow"
          >
            {level < 100 ? "► NEXT LEVEL ◄" : "🏆 YOU MASTERED DSA! 🏆"}
          </Button>
        )}
      </Card>

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  )
}
