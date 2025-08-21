import { type NextRequest, NextResponse } from "next/server"
import { getLeaderboard } from "@/lib/mysql"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tryoutId = searchParams.get("tryoutId")

    const leaderboard = await getLeaderboard(tryoutId || undefined)
    return NextResponse.json({ leaderboard })
  } catch (error) {
    console.error("Get leaderboard error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
