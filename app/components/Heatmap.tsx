"use client"

import dayjs from "dayjs"
import { useEffect, useState } from "react"
import { getProgress } from "../storage/db"

const intensityMap: any = {
  0: "bg-[#F6F5F5] border border-gray-300",
  1: "bg-[#D9E2FF]",
  2: "bg-[#C2D9FF]",
  3: "bg-[#525CEB]",
  4: "bg-[#414BEA]"
}

function generateDays() {

  const start = dayjs().startOf("year")
  const days = []

  for (let i = 0; i < 365; i++) {
    days.push(start.add(i, "day"))
  }

  return days
}

export default function Heatmap() {

  const [activity, setActivity] = useState<any>({})

  const days = generateDays()

  useEffect(() => {

    async function loadProgress() {

      const progressMap: any = {}

      for (let day of days) {

        const date = day.format("YYYY-MM-DD")

        const data = await getProgress(date)

        if (data?.solved) {
          progressMap[date] = 4
        } else {
          progressMap[date] = 0
        }

      }

      setActivity(progressMap)

    }

    loadProgress()

  }, [])

  return (

    <div className="grid grid-cols-52 gap-1 p-10">

      {days.map((day, i) => {

        const date = day.format("YYYY-MM-DD")

        const intensity = activity[date] ?? 0

        return (
          <div
            key={i}
            className={`w-3 h-3 rounded-sm ${intensityMap[intensity]} transition-all`}
            title={date}
          />
        )

      })}

    </div>

  )

}