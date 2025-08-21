import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const stats = await query(`
      SELECT 
        COUNT(DISTINCT ur.id) as tryouts_done,
        AVG(ur.total_score) as average_score,
        MAX(ur.total_score) as highest_score,
        MIN(ur.rank_position) as best_rank,
        (SELECT COUNT(*) FROM user_results) as total_participants
      FROM user_results ur
      WHERE ur.user_id = 1
    `)

    const totalTryouts = await query(`
      SELECT COUNT(*) as total FROM tryout_sessions WHERE status = 'active'
    `)

    return NextResponse.json({
      tryoutsDone: stats[0]?.tryouts_done || 0,
      totalTryouts: totalTryouts[0]?.total || 0,
      averageScore: Math.round(stats[0]?.average_score || 0),
      highestScore: stats[0]?.highest_score || 0,
      bestRank: stats[0]?.best_rank || 0,
      totalParticipants: stats[0]?.total_participants || 0,
    })
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
