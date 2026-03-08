"use client"

import { useEffect, useState } from "react"

import Header from "./components/Header"
import Heatmap from "./components/Heatmap"
import PuzzleBoard from "./components/PuzzleBoard"
import StreakCard from "./components/StreakCard"

import { generatePuzzle } from "./lib/puzzleEngine"
import { calculateStreak } from "./lib/streak"

export default function Home() {

  const puzzle = generatePuzzle()

  const [streak, setStreak] = useState(0)

  useEffect(() => {

    async function loadStreak() {

      const s = await calculateStreak()

      setStreak(s)

    }

    loadStreak()

  }, [])

  return (

    <main className="min-h-screen bg-[#F6F5F5] p-10">

      <div className="max-w-3xl mx-auto">

        <Header />

        <StreakCard streak={streak} />

        <Heatmap />

        <PuzzleBoard puzzle={puzzle} />

      </div>

    </main>

  )

}