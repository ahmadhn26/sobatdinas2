import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    // Get active packages with their tryout sessions
    const packages = await query(`
      SELECT 
        p.id,
        p.name,
        p.tryout_count,
        up.expires_at,
        COUNT(DISTINCT tr.session_id) as sessions_completed
      FROM user_packages up
      JOIN packages p ON up.package_name = p.name
      LEFT JOIN tryout_results tr ON tr.user_id = up.user_id
      LEFT JOIN tryout_sessions ts ON tr.session_id = ts.id AND ts.package_id = p.id
      WHERE up.user_id = 1 AND up.status = 'active' AND up.expires_at > NOW()
      GROUP BY p.id, p.name, p.tryout_count, up.expires_at
    `)

    const activePackages = await Promise.all(packages.map(async (pkg: any) => {
      // Get tryout sessions for this package
      const sessions = await query(`
        SELECT id, name, created_at
        FROM tryout_sessions 
        WHERE package_id = ? AND status = 'active'
        ORDER BY created_at ASC
        LIMIT 1
      `, [pkg.id])

      const progress = pkg.tryout_count > 0 ? Math.round((pkg.sessions_completed / pkg.tryout_count) * 100) : 0
      const remaining = Math.max(0, pkg.tryout_count - pkg.sessions_completed)

      return {
        id: sessions[0]?.id || pkg.id, // Use first session ID for link
        name: pkg.name,
        progress: progress,
        remaining: remaining,
        total: pkg.tryout_count,
        expiresAt: pkg.expires_at,
        packageId: pkg.id
      }
    }))

    return NextResponse.json(activePackages)
  } catch (error) {
    console.error("Error fetching active packages:", error)
    return NextResponse.json([])
  }
}
