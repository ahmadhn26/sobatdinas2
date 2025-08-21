import { NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionId = params.id

    // Get tryout session with package information
    const sessionData = await query(`
      SELECT 
        ts.*,
        p.name as package_name,
        p.price,
        p.discount_price,
        p.features
      FROM tryout_sessions ts
      LEFT JOIN packages p ON ts.package_id = p.id
      WHERE ts.id = ? AND ts.status = 'active'
    `, [sessionId])

    if (sessionData.length === 0) {
      return NextResponse.json({ error: "Tryout session not found" }, { status: 404 })
    }

    const session = sessionData[0]

    // Get questions count for this session
    const questionCounts = await query(`
      SELECT 
        category,
        COUNT(*) as count
      FROM questions 
      WHERE session_id = ?
      GROUP BY category
    `, [sessionId])

    // Convert question counts to object
    const counts = {
      TWK: 0,
      TIU: 0,
      TKP: 0
    }

    questionCounts.forEach((item: any) => {
      counts[item.category as keyof typeof counts] = item.count
    })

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

    const responseData = {
      id: session.id,
      name: session.name,
      description: session.description,
      package: session.package_name || "Paket Tidak Diketahui",
      duration: session.duration_minutes,
      totalQuestions: counts.TWK + counts.TIU + counts.TKP,
      twkQuestions: counts.TWK,
      tiuQuestions: counts.TIU,
      tkpQuestions: counts.TKP,
      packageFeatures: features,
      price: session.price,
      discountPrice: session.discount_price,
      isCompleted: false, // TODO: Check user completion status
      attempts: 0, // TODO: Get user attempts
      maxAttempts: 1,
    }

    return NextResponse.json(responseData)
  } catch (error) {
    console.error("Get tryout session error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}