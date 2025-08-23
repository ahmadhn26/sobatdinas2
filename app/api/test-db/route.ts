export async function GET() {
  try {
    const { query } = await import("@/lib/mysql")

    // Test connection with simple query
    const result = await query("SELECT 1 as test, NOW() as current_time")

    // Test if new tables exist
    const tableChecks = await Promise.all([
      query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_schema = ? AND table_name = 'packages'
      `, [process.env.DB_NAME || "sobat_dinas"]),
      
      query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_schema = ? AND table_name = 'sessions'
      `, [process.env.DB_NAME || "sobat_dinas"]),
      
      query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_schema = ? AND table_name = 'questions'
      `, [process.env.DB_NAME || "sobat_dinas"]),
      
      query(`
        SELECT COUNT(*) as count 
        FROM information_schema.tables 
        WHERE table_schema = ? AND table_name = 'users'
      `, [process.env.DB_NAME || "sobat_dinas"])
    ])

    // Test data counts
    let dataCounts = {}
    try {
      const [packages, sessions, questions, users] = await Promise.all([
        query("SELECT COUNT(*) as count FROM packages"),
        query("SELECT COUNT(*) as count FROM sessions"),
        query("SELECT COUNT(*) as count FROM questions"),
        query("SELECT COUNT(*) as count FROM users")
      ])
      
      dataCounts = {
        packages: packages[0].count,
        sessions: sessions[0].count,
        questions: questions[0].count,
        users: users[0].count
      }
    } catch (err) {
      dataCounts = { error: "Tables may not exist yet" }
    }

    return Response.json({
      success: true,
      message: "Database connected successfully!",
      connection: "OK",
      database: process.env.DB_NAME || "sobat_dinas",
      testQuery: result[0],
      tables: {
        packages: tableChecks[0][0].count > 0,
        sessions: tableChecks[1][0].count > 0,
        questions: tableChecks[2][0].count > 0,
        users: tableChecks[3][0].count > 0
      },
      dataCounts,
      structure_status: {
        new_structure: tableChecks[0][0].count > 0 && tableChecks[1][0].count > 0 && tableChecks[2][0].count > 0,
        message: tableChecks[0][0].count > 0 && tableChecks[1][0].count > 0 && tableChecks[2][0].count > 0 
          ? "✅ New structure: Packages → Sessions → Questions (110/session) is ready!" 
          : "⚠️ Please run the SQL script to create the new database structure"
      }
    })
  } catch (error: any) {
    return Response.json(
      {
        success: false,
        message: "Database connection failed",
        error: error.message,
        details: {
          host: process.env.DB_HOST || "localhost",
          port: process.env.DB_PORT || "3306",
          user: process.env.DB_USER || "root",
          database: process.env.DB_NAME || "sobat_dinas",
        },
        suggestion: "Make sure MySQL is running and the database exists. Run 'mysql -u root -p sobat_dinas < sobat_dinas_complete.sql' to setup the database."
      },
      { status: 500 },
    )
  }
}
