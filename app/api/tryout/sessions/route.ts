import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const packageId = searchParams.get("packageId")
    const userId = searchParams.get("userId")

    let sql = `
      SELECT 
        ts.*,
        p.name as package_name,
        p.price,
        p.discount_price,
        p.features,
        (SELECT COUNT(*) FROM questions WHERE session_id = ts.id AND category = 'TWK') as twk_count,
        (SELECT COUNT(*) FROM questions WHERE session_id = ts.id AND category = 'TIU') as tiu_count,
        (SELECT COUNT(*) FROM questions WHERE session_id = ts.id AND category = 'TKP') as tkp_count
      FROM tryout_sessions ts
      LEFT JOIN packages p ON ts.package_id = p.id
      WHERE ts.status = 'active'
    `
    
    const params: any[] = []

    if (packageId) {
      sql += " AND ts.package_id = ?"
      params.push(packageId)
    }

    sql += " ORDER BY ts.created_at DESC"

    const sessions = await query(sql, params)

    // Get user completion status if userId is provided
    let userResults: any[] = []
    if (userId) {
      userResults = await query(`
        SELECT session_id, COUNT(*) as attempts, MAX(completed_at) as last_completed
        FROM tryout_results 
        WHERE user_id = ?
        GROUP BY session_id
      `, [userId])
    }

    const userResultsMap = new Map()
    userResults.forEach((result: any) => {
      userResultsMap.set(result.session_id, {
        attempts: result.attempts,
        lastCompleted: result.last_completed,
        isCompleted: result.attempts > 0
      })
    })

    const formattedSessions = sessions.map((session: any) => {
      const userResult = userResultsMap.get(session.id) || {
        attempts: 0,
        lastCompleted: null,
        isCompleted: false
      }

      // Parse features if it's a JSON string
      let features = []
      if (session.features) {
        try {
          features = typeof session.features === 'string' 
            ? JSON.parse(session.features) 
            : session.features
        } catch (e) {
          features = []
        }
      }

      return {
        id: session.id,
        name: session.name,
        description: session.description,
        package: session.package_name || "Paket Tidak Diketahui",
        packageId: session.package_id,
        duration: session.duration_minutes,
        totalQuestions: (session.twk_count || 0) + (session.tiu_count || 0) + (session.tkp_count || 0),
        twkQuestions: session.twk_count || 0,
        tiuQuestions: session.tiu_count || 0,
        tkpQuestions: session.tkp_count || 0,
        packageFeatures: features,
        price: session.price,
        discountPrice: session.discount_price,
        isCompleted: userResult.isCompleted,
        attempts: userResult.attempts,
        lastCompleted: userResult.lastCompleted,
        maxAttempts: 1,
        createdAt: session.created_at
      }
    })

    return NextResponse.json({ sessions: formattedSessions })
  } catch (error) {
    console.error("Get tryout sessions error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}