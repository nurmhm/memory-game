"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, Heart } from "lucide-react"

type Difficulty = "easy" | "medium" | "hard"
type GameState = "IDLE" | "MEMORIZE" | "HIDE" | "FIND" | "RESULT" | "GAME_OVER"

interface GameConfig {
  gridSize: number
  highlightCount: { min: number; max: number }
  memorizeTime: number
  findTime: { min: number; max: number }
  lives: number
  correctScore: number
  wrongLivesPenalty: number
}

const CONFIG: Record<Difficulty, GameConfig> = {
  easy: {
    gridSize: 4,
    highlightCount: { min: 5, max: 7 },
    memorizeTime: 3000,
    findTime: { min: 10000, max: 15000 },
    lives: 3,
    correctScore: 10,
    wrongLivesPenalty: 1,
  },
  medium: {
    gridSize: 6,
    highlightCount: { min: 10, max: 12 },
    memorizeTime: 2000,
    findTime: { min: 8000, max: 10000 },
    lives: 3,
    correctScore: 15,
    wrongLivesPenalty: 1,
  },
  hard: {
    gridSize: 8,
    highlightCount: { min: 18, max: 22 },
    memorizeTime: 1500,
    findTime: { min: 5000, max: 7000 },
    lives: 3,
    correctScore: 25,
    wrongLivesPenalty: 2,
  },
}

const MOTIVATIONAL_MESSAGES = [
  "Amazing!",
  "Perfect!",
  "On Fire!",
  "Brilliant!",
  "Unstoppable!",
  "Genius!",
  "Excellent!",
  "Outstanding!",
  "Keep Going!",
  "Superb Memory!",
]

export default function MemoryGame() {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null)
  const [gameState, setGameState] = useState<GameState>("IDLE")
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [round, setRound] = useState(1)
  const [highlightedIndices, setHighlightedIndices] = useState<Set<number>>(new Set())
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(new Set())
  const [timer, setTimer] = useState(0)
  const [flashAnimation, setFlashAnimation] = useState<{ index: number; type: "correct" | "wrong" } | null>(null)
  const [motivationalMessage, setMotivationalMessage] = useState<string>("")
  const [combo, setCombo] = useState(0)
  const [bestCombo, setBestCombo] = useState(0)

  const config = difficulty ? CONFIG[difficulty] : null
  const gridSize = config?.gridSize || 8
  const totalBlocks = gridSize * gridSize

  // Generate random highlighted blocks
  const generateHighlightedBlocks = useCallback(() => {
    if (!config) return
    const { min, max } = config.highlightCount
    const count = Math.floor(Math.random() * (max - min + 1)) + min
    const indices = new Set<number>()
    while (indices.size < count) {
      indices.add(Math.floor(Math.random() * totalBlocks))
    }
    return indices
  }, [config, totalBlocks])

  // Start a new round
  const startRound = useCallback(() => {
    if (!config) return
    const highlighted = generateHighlightedBlocks()
    if (!highlighted) return

    setHighlightedIndices(highlighted)
    setSelectedIndices(new Set())
    setGameState("MEMORIZE")

    // Memorize phase
    setTimeout(() => {
      setGameState("HIDE")

      // Short pause before find phase
      setTimeout(() => {
        setGameState("FIND")
        const findTime =
          Math.floor(Math.random() * (config.findTime.max - config.findTime.min + 1)) + config.findTime.min
        setTimer(Math.floor(findTime / 1000))
      }, 500)
    }, config.memorizeTime)
  }, [config, generateHighlightedBlocks])

  // Start game
  const startGame = (diff: Difficulty) => {
    setDifficulty(diff)
    setScore(0)
    setLives(CONFIG[diff].lives)
    setRound(1)
    setCombo(0)
    setBestCombo(0)
    setGameState("MEMORIZE")
  }

  // Timer countdown
  useEffect(() => {
    if (gameState === "FIND" && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            // Time's up
            handleTimeUp()
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [gameState, timer])

  // Handle time up
  const handleTimeUp = () => {
    setGameState("RESULT")
  }

  // Handle block click
  const handleBlockClick = (index: number) => {
    if ((gameState !== "FIND" && gameState !== "RESULT") || selectedIndices.has(index)) return

    const newSelected = new Set(selectedIndices)
    newSelected.add(index)
    setSelectedIndices(newSelected)

    if (gameState === "FIND") {
      // Check if correct
      if (highlightedIndices.has(index)) {
        setFlashAnimation({ index, type: "correct" })

        const newCombo = combo + 1
        setCombo(newCombo)
        if (newCombo > bestCombo) {
          setBestCombo(newCombo)
        }

        const comboBonus = Math.floor(newCombo / 3) * 5
        setScore((prev) => prev + (config?.correctScore || 10) + comboBonus)

        let message = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)]
        if (newCombo >= 5) {
          message = `${newCombo}x COMBO! ${message}`
        }
        setMotivationalMessage(message)
        setTimeout(() => setMotivationalMessage(""), 1800)

        // Check if all found
        const foundAll = Array.from(highlightedIndices).every((i) => newSelected.has(i))
        if (foundAll) {
          setTimeout(() => {
            setGameState("RESULT")
          }, 300)
        }
      } else {
        setCombo(0)
        setFlashAnimation({ index, type: "wrong" })
        const newLives = lives - (config?.wrongLivesPenalty || 1)
        setLives(newLives)

        if (newLives <= 0) {
          setTimeout(() => {
            setGameState("GAME_OVER")
          }, 500)
        }
      }

      // Clear animation
      setTimeout(() => setFlashAnimation(null), 500)
    }
  }

  // Start first round when difficulty is selected
  useEffect(() => {
    if (difficulty && gameState === "MEMORIZE" && round === 1) {
      startRound()
    }
  }, [difficulty, gameState, round, startRound])

  // Render mode selection
  if (!difficulty) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 sm:p-6">
        <div className="max-w-2xl w-full space-y-6 sm:space-y-8 text-center animate-slide-up">
          <div className="space-y-3 sm:space-y-4">
            <div className="flex justify-center">
              <div className="p-3 sm:p-4 rounded-full bg-primary/20 animate-pulse-glow">
                <Brain className="w-10 h-10 sm:w-12 sm:h-12 text-primary animate-float" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">Memory Grid</h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto px-4">
              Train your visual memory and concentration by remembering highlighted blocks
            </p>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3">
            {(["easy", "medium", "hard"] as const).map((mode) => (
              <Card
                key={mode}
                className="p-4 sm:p-6 space-y-3 sm:space-y-4 hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 cursor-pointer hover:scale-105 active:scale-95"
                onClick={() => startGame(mode)}
              >
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-semibold capitalize text-foreground">{mode}</h3>
                  <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
                    <p>
                      {CONFIG[mode].gridSize}×{CONFIG[mode].gridSize} grid
                    </p>
                    <p>
                      {CONFIG[mode].highlightCount.min}-{CONFIG[mode].highlightCount.max} blocks
                    </p>
                    <p>{CONFIG[mode].memorizeTime / 1000}s memorize</p>
                  </div>
                </div>
                <Button className="w-full" variant={mode === "hard" ? "default" : "outline"}>
                  Start {mode}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Render game over
  if (gameState === "GAME_OVER") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 sm:p-6">
        <div className="max-w-md w-full space-y-6 sm:space-y-8 text-center animate-slide-up">
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Game Over</h2>
            <div className="space-y-2">
              <p className="text-4xl sm:text-5xl font-bold text-primary animate-pulse-glow">{score}</p>
              <p className="text-sm sm:text-base text-muted-foreground">Final Score</p>
            </div>
            <div className="text-xs sm:text-sm text-muted-foreground space-y-1">
              <p>Rounds completed: {round - 1}</p>
              <p>Best combo: {bestCombo}x</p>
              <p className="capitalize">Difficulty: {difficulty}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Button onClick={() => startGame(difficulty)} className="flex-1">
              Play Again
            </Button>
            <Button
              onClick={() => {
                setDifficulty(null)
                setGameState("IDLE")
              }}
              variant="outline"
              className="flex-1"
            >
              Change Mode
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // Render game
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* HUD */}
      <div className="border-b bg-card/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-xs text-muted-foreground">Score</p>
              <p className="text-xl sm:text-2xl font-bold text-foreground">{score}</p>
            </div>
            <div className="space-y-0.5 sm:space-y-1">
              <p className="text-xs text-muted-foreground">Round</p>
              <p className="text-xl sm:text-2xl font-bold text-foreground">{round}</p>
            </div>
            {combo > 0 && (
              <div className="space-y-0.5 sm:space-y-1">
                <p className="text-xs text-muted-foreground">Combo</p>
                <p className="text-xl sm:text-2xl font-bold text-accent animate-success-burst">{combo}x</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            {gameState === "FIND" && (
              <div className="space-y-0.5 sm:space-y-1 text-right">
                <p className="text-xs text-muted-foreground">Time</p>
                <p
                  className={`text-xl sm:text-2xl font-bold tabular-nums transition-colors ${
                    timer <= 3 ? "text-destructive animate-timer-pulse" : "text-foreground"
                  }`}
                >
                  {timer}s
                </p>
              </div>
            )}
            <div className="flex gap-0.5 sm:gap-1">
              {Array.from({ length: config?.lives || 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 ${
                    i < lives ? "fill-red-500 text-red-500 scale-100" : "fill-gray-100 text-gray-100 scale-75 opacity-30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Game area */}
      <div className="flex-1 flex items-center justify-center p-3 sm:p-4">
        <div className="space-y-4 sm:space-y-6 text-center w-full">
          {/* Status message */}
          <div className="min-h-[2.5rem] sm:min-h-[3rem] flex flex-col items-center justify-center px-4">
            {gameState === "MEMORIZE" && (
              <p className="text-base sm:text-lg font-medium text-primary animate-pulse">
                Memorize the highlighted blocks...
              </p>
            )}
            {gameState === "HIDE" && (
              <p className="text-base sm:text-lg font-medium text-muted-foreground">Get ready...</p>
            )}
            {gameState === "FIND" && (
              <>
                <p className="text-base sm:text-lg font-medium text-foreground">Click the blocks you remember!</p>
                {motivationalMessage && (
                  <p className="text-lg sm:text-xl font-bold text-accent mt-2 animate-slide-up">
                    {motivationalMessage}
                  </p>
                )}
              </>
            )}
            {gameState === "RESULT" && (
              <p className="text-base sm:text-lg font-medium text-primary">
                {Array.from(selectedIndices).filter((i) => highlightedIndices.has(i)).length === highlightedIndices.size
                  ? "Perfect Round! 🎯"
                  : "Review your choices"}
              </p>
            )}
          </div>

          {/* Grid */}
          <div
            className="grid gap-1.5 sm:gap-2 mx-auto"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              maxWidth: `${Math.min(600, gridSize * 48)}px`,
              width: "100%",
              padding: "0 1rem",
            }}
          >
            {Array.from({ length: totalBlocks }).map((_, index) => {
              const isHighlighted = gameState === "MEMORIZE" && highlightedIndices.has(index)
              const isSelected = selectedIndices.has(index)
              const isFlashing = flashAnimation?.index === index
              const isCorrectSelection = gameState === "RESULT" && isSelected && highlightedIndices.has(index)
              const isWrongSelection = gameState === "RESULT" && isSelected && !highlightedIndices.has(index)
              const isMissed = gameState === "RESULT" && !isSelected && highlightedIndices.has(index)

              return (
                <button
                  key={index}
                  onClick={() => handleBlockClick(index)}
                  disabled={gameState !== "FIND"}
                  className={`
                    aspect-square rounded-md sm:rounded-lg transition-all duration-300
                    ${gameState === "FIND" ? "hover:scale-110 active:scale-95 hover:border-primary hover:shadow-lg hover:shadow-primary/30 cursor-pointer" : "cursor-default"}
                    ${isHighlighted ? "bg-primary shadow-lg shadow-primary/50 scale-105 animate-pulse-glow" : "bg-muted"}
                    ${isSelected && gameState === "FIND" && !isFlashing ? "bg-green-500 shadow-lg shadow-green-500/50 scale-105" : ""}
                    ${isFlashing && flashAnimation?.type === "correct" ? "bg-green-500 shadow-xl shadow-green-500/70 scale-110 animate-success-burst" : ""}
                    ${isFlashing && flashAnimation?.type === "wrong" ? "bg-red-500 shadow-xl shadow-red-500/70 animate-shake" : ""}
                    ${isCorrectSelection ? "bg-green-500 shadow-lg shadow-green-500/50 scale-105" : ""}
                    ${isWrongSelection ? "bg-red-500 shadow-lg shadow-red-500/50 scale-105" : ""}
                    ${isMissed ? "bg-yellow-500/50 shadow-lg shadow-yellow-500/30" : ""}
                    border-2 border-transparent
                  `}
                  style={{
                    minWidth: "28px",
                    minHeight: "28px",
                  }}
                  aria-label={`Block ${index + 1}`}
                />
              )
            })}
          </div>

          {/* Progress */}
          {gameState === "FIND" && (
            <p className="text-xs sm:text-sm text-muted-foreground">
              Found: {Array.from(selectedIndices).filter((i) => highlightedIndices.has(i)).length} /{" "}
              {highlightedIndices.size}
            </p>
          )}

          {/* Continue button during RESULT state */}
          {gameState === "RESULT" && (
            <Button
              onClick={() => {
                if (lives <= 0) {
                  setGameState("GAME_OVER")
                } else {
                  setRound((prev) => prev + 1)
                  startRound()
                }
              }}
              className="mt-4 animate-slide-up min-w-[200px]"
            >
              Continue to Round {round + 1}
            </Button>
          )}
        </div>
      </div>
      {/* Developer info */}

   
    </div>
  )
}
