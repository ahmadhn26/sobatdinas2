import { NextResponse } from "next/server"
import { query } from "@/lib/mysql"

export async function GET() {
  try {
    const packages = await query(`
      SELECT 
        id,
        name,
        price,
        discount_price,
        features,
        tryout_count
      FROM packages 
      WHERE status = 'active'
      ORDER BY price ASC
      LIMIT 3
    `)

    const recommendedPackages = packages.map((pkg: any) => {
      let features = []
      try {
        features = typeof pkg.features === 'string' ? JSON.parse(pkg.features) : pkg.features || []
      } catch (e) {
        features = []
      }
      
      return {
        id: pkg.id,
        name: pkg.name,
        price: pkg.discount_price || pkg.price,
        originalPrice: pkg.price,
        features: features,
        popular: pkg.tryout_count >= 15, // Mark packages with 15+ tryouts as popular
      }
    })

    return NextResponse.json(recommendedPackages)
  } catch (error) {
    console.error("Error fetching recommended packages:", error)
    return NextResponse.json([])
  }
}
