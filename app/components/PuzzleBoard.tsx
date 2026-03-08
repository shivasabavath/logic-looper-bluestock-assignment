"use client"

import { useState } from "react"
import { saveProgress } from "../storage/db"

export default function PuzzleBoard({ puzzle }: any) {

  const [input, setInput] = useState("")
  const [result, setResult] = useState("")
  const [hint, setHint] = useState("")
  const [hintUsed, setHintUsed] = useState(false)

  async function checkAnswer() {

    if (input === puzzle.answer) {

      setResult("Correct 🎉")

      await saveProgress({
        date: puzzle.id,
        solved: true
      })

    } else {
      setResult("Wrong answer. Try again.")
    }

  }

  function showHint() {

    if (hintUsed) return

    const firstChar = puzzle.answer[0]

    setHint(`Hint: The answer starts with "${firstChar}"`)
    setHintUsed(true)

  }

  return (

    <div className="text-center mt-10">

      <p className="text-gray-500 mb-2">
        {puzzle.type.toUpperCase()} PUZZLE
      </p>

      <h2 className="text-xl font-bold mb-4">
        {puzzle.question}
      </h2>

      <input
        className="border p-2 rounded"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        className="ml-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={checkAnswer}
      >
        Submit
      </button>

      <button
        className="ml-2 px-4 py-2 bg-yellow-400 text-black rounded"
        onClick={showHint}
      >
        💡 Hint
      </button>

      <p className="mt-4">{result}</p>

      <p className="text-sm text-gray-600 mt-2">
        {hint}
      </p>

    </div>

  )
}