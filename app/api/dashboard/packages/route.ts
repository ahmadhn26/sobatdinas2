import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query(`
      SELECT 
        p.id,
        p.name,
        up.sessions_used,
        p.sessions_count as total,
        up.expires_at,
        ROUND((up.sessions_used / p.sessions_count) * 100) as progress
      FROM user_packages up
      JOIN packages p ON up.package_id = p.id
      WHERE up.user_id = 1 AND up.status = 'active' AND up.expires_at > NOW()
    `)

    const activePackages = packages.map((pkg: any) => ({
      id: pkg.id,
      name: pkg.name,
      progress: pkg.progress,
      remaining: pkg.total - pkg.sessions_used,
      total: pkg.total,
      expiresAt: pkg.expires_at,
    }))

    return NextResponse.json(activePackages)
  } catch (error) {
    console.error("Error fetching active packages:", error)
    return NextResponse.json([])
  }
}
