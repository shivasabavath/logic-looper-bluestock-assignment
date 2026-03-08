import { openDB } from "idb"

let dbPromise: any = null

function getDB() {

  if (typeof window === "undefined") return null

  if (!dbPromise) {

    dbPromise = openDB("logic-looper-db", 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains("progress")) {
          db.createObjectStore("progress", { keyPath: "date" })
        }
      }
    })

  }

  return dbPromise
}

export async function saveProgress(entry: any) {

  const db = await getDB()

  if (!db) return

  return db.put("progress", entry)

}

export async function getProgress(date: string) {

  const db = await getDB()

  if (!db) return null

  return db.get("progress", date)

}