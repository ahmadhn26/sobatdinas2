import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    // Fixed table name and column names
    const stats = await query(`
      SELECT 
        COUNT(DISTINCT tr.id) as tryouts_done,
        AVG(tr.total_score) as average_score,
        MAX(tr.total_score) as highest_score,
        (SELECT COUNT(DISTINCT user_id) FROM tryout_results) as total_participants
      FROM tryout_results tr
      WHERE tr.user_id = 1
    `)

    const totalTryouts = await query(`
      SELECT COUNT(*) as total FROM tryout_sessions WHERE status = 'active'
    `)

    // Calculate best rank (this would need a more complex query for actual ranking)
    const rankQuery = await query(`
      SELECT COUNT(*) + 1 as best_rank
      FROM tryout_results tr2
      WHERE tr2.total_score > (
        SELECT MAX(tr1.total_score) 
        FROM tryout_results tr1 
        WHERE tr1.user_id = 1
      )
    `)

    return NextResponse.json({
      tryoutsDone: stats[0]?.tryouts_done || 0,
      totalTryouts: totalTryouts[0]?.total || 0,
      averageScore: Math.round(stats[0]?.average_score || 0),
      highestScore: stats[0]?.highest_score || 0,
      bestRank: rankQuery[0]?.best_rank || 0,
      totalParticipants: stats[0]?.total_participants || 0,
    })
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json({
      tryoutsDone: 0,
      totalTryouts: 0,
      averageScore: 0,
      highestScore: 0,
      bestRank: 0,
      totalParticipants: 0,
    })
  }
}
