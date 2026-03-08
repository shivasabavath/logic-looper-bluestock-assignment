import dayjs from "dayjs"

export function generatePuzzle() {

  const today = dayjs().format("YYYY-MM-DD")

  const startOfYear = dayjs().startOf("year")
  const todayDate = dayjs()

  const dayOfYear = todayDate.diff(startOfYear, "day") + 1

  let puzzles

  if (dayOfYear <= 30) {

    puzzles = [
      { type: "easy", question: "2, 4, 6, 8, ?", answer: "10" },
      { type: "easy", question: "1, 3, 5, 7, ?", answer: "9" }
    ]

  } else if (dayOfYear <= 120) {

    puzzles = [
      { type: "medium", question: "2, 4, 8, 16, ?", answer: "32" },
      { type: "medium", question: "3, 6, 12, 24, ?", answer: "48" }
    ]

  } else {

    puzzles = [
      { type: "hard", question: "1, 4, 9, 16, ?", answer: "25" },
      { type: "hard", question: "5, 10, 20, 40, ?", answer: "80" }
    ]

  }

  const seed = parseInt(today.replace(/-/g, ""))

  const index = seed % puzzles.length

  return {
    id: today,
    type: puzzles[index].type,
    question: puzzles[index].question,
    answer: puzzles[index].answer
  }

}