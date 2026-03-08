import dayjs from "dayjs"
import { getProgress } from "../storage/db"

export async function calculateStreak() {

  let streak = 0
  let current = dayjs()

  while (true) {

    const date = current.format("YYYY-MM-DD")

    const progress = await getProgress(date)

    if (progress?.solved) {
      streak++
      current = current.subtract(1, "day")
    } else {
      break
    }

  }

  return streak

}