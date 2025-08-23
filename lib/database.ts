import { createClient } from "@supabase/supabase-js"

// Database configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url"
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-key"

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database types - Updated structure: Packages → Sessions → Questions
export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: "user" | "admin"
  status: "active" | "blocked"
  created_at: string
  updated_at: string
}

export interface Package {
  id: string
  name: string
  price: number
  discount_price: number
  features: string[]
  session_count: number
  duration_months: number
  status: "active" | "inactive"
  created_at: string
}

export interface Session {
  id: string
  package_id: string
  name: string
  description: string
  duration_minutes: number
  question_count: number
  twk_count: number
  tiu_count: number
  tkp_count: number
  order_number: number
  status: "active" | "inactive"
  created_at: string
}

export interface Question {
  id: string
  session_id: string
  category: "TWK" | "TIU" | "TKP"
  subcategory: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  option_e: string
  correct_answer: "A" | "B" | "C" | "D" | "E"
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  order_number: number
  created_at: string
}

export interface UserAnswer {
  id: string
  user_id: string
  session_id: string
  question_id: string
  selected_answer: "A" | "B" | "C" | "D" | "E" | null
  is_flagged: boolean
  answered_at: string
}

export interface SessionResult {
  id: string
  user_id: string
  session_id: string
  twk_score: number
  tiu_score: number
  tkp_score: number
  total_score: number
  twk_status: "LULUS" | "TIDAK LULUS"
  tiu_status: "LULUS" | "TIDAK LULUS"
  tkp_status: "LULUS" | "TIDAK LULUS"
  overall_status: "LULUS" | "TIDAK LULUS"
  rank_position: number
  completed_at: string
}

export interface UserPackage {
  id: string
  user_id: string
  package_id: string
  status: "active" | "expired"
  expires_at: string
  created_at: string
}

export interface Transaction {
  id: string
  user_id: string
  package_id: string
  amount: number
  payment_method: string
  payment_proof: string | null
  status: "pending" | "approved" | "rejected"
  created_at: string
  updated_at: string
}

// Database functions
export const db = {
  // Users
  async getUsers() {
    const { data, error } = await supabase.from("users").select("*").order("created_at", { ascending: false })
    return { data, error }
  },

  async getUserById(id: string) {
    const { data, error } = await supabase.from("users").select("*").eq("id", id).single()
    return { data, error }
  },

  async createUser(user: Omit<User, "id" | "created_at" | "updated_at">) {
    const { data, error } = await supabase.from("users").insert([user]).select().single()
    return { data, error }
  },

  async updateUser(id: string, updates: Partial<User>) {
    const { data, error } = await supabase
      .from("users")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single()
    return { data, error }
  },

  // Packages
  async getPackages() {
    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("status", "active")
      .order("price", { ascending: true })
    return { data, error }
  },

  async getPackageById(id: string) {
    const { data, error } = await supabase.from("packages").select("*").eq("id", id).eq("status", "active").single()
    return { data, error }
  },

  async createPackage(pkg: Omit<Package, "id" | "created_at">) {
    const { data, error } = await supabase.from("packages").insert([pkg]).select().single()
    return { data, error }
  },

  async updatePackage(id: string, updates: Partial<Package>) {
    const { data, error } = await supabase.from("packages").update(updates).eq("id", id).select().single()
    return { data, error }
  },

  // Sessions
  async getSessionsByPackageId(packageId: string) {
    const { data, error } = await supabase
      .from("sessions")
      .select("*")
      .eq("package_id", packageId)
      .eq("status", "active")
      .order("order_number", { ascending: true })
    return { data, error }
  },

  async getSessionById(id: string) {
    const { data, error } = await supabase.from("sessions").select("*").eq("id", id).single()
    return { data, error }
  },

  async createSession(session: Omit<Session, "id" | "created_at">) {
    const { data, error } = await supabase.from("sessions").insert([session]).select().single()
    return { data, error }
  },

  async updateSession(id: string, updates: Partial<Session>) {
    const { data, error } = await supabase.from("sessions").update(updates).eq("id", id).select().single()
    return { data, error }
  },

  async deleteSession(id: string) {
    const { data, error } = await supabase.from("sessions").update({ status: "inactive" }).eq("id", id)
    return { data, error }
  },

  // Questions (110 per session)
  async getQuestionsBySessionId(sessionId: string) {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .eq("session_id", sessionId)
      .order("order_number", { ascending: true })
    return { data, error }
  },

  async getQuestionById(id: string) {
    const { data, error } = await supabase.from("questions").select("*").eq("id", id).single()
    return { data, error }
  },

  async createQuestion(question: Omit<Question, "id" | "created_at">) {
    const { data, error } = await supabase.from("questions").insert([question]).select().single()
    return { data, error }
  },

  async updateQuestion(id: string, updates: Partial<Question>) {
    const { data, error } = await supabase.from("questions").update(updates).eq("id", id).select().single()
    return { data, error }
  },

  async deleteQuestion(id: string) {
    const { data, error } = await supabase.from("questions").delete().eq("id", id)
    return { data, error }
  },

  async createBulkQuestions(questions: Omit<Question, "id" | "created_at">[]) {
    const { data, error } = await supabase.from("questions").insert(questions).select()
    return { data, error }
  },

  // User Answers
  async saveUserAnswer(answer: Omit<UserAnswer, "id" | "answered_at">) {
    const { data, error } = await supabase
      .from("user_answers")
      .upsert([{ ...answer, answered_at: new Date().toISOString() }], {
        onConflict: "user_id,session_id,question_id",
      })
      .select()
      .single()
    return { data, error }
  },

  async getUserAnswers(userId: string, sessionId: string) {
    const { data, error } = await supabase
      .from("user_answers")
      .select("*, questions(*)")
      .eq("user_id", userId)
      .eq("session_id", sessionId)
    return { data, error }
  },

  // Session Results
  async saveSessionResult(result: Omit<SessionResult, "id">) {
    const { data, error } = await supabase.from("session_results").insert([result]).select().single()
    return { data, error }
  },

  async getSessionResult(userId: string, sessionId: string) {
    const { data, error } = await supabase
      .from("session_results")
      .select("*, sessions(*, packages(*))")
      .eq("user_id", userId)
      .eq("session_id", sessionId)
      .single()
    return { data, error }
  },

  async getUserSessionHistory(userId: string) {
    const { data, error } = await supabase
      .from("session_results")
      .select("*, sessions(*, packages(*))")
      .eq("user_id", userId)
      .order("completed_at", { ascending: false })
    return { data, error }
  },

  async getSessionLeaderboard(sessionId: string) {
    const { data, error } = await supabase
      .from("session_results")
      .select("*, users(name)")
      .eq("session_id", sessionId)
      .order("total_score", { ascending: false })
      .limit(100)
    return { data, error }
  },

  // User Packages
  async getUserPackages(userId: string) {
    const { data, error } = await supabase
      .from("user_packages")
      .select("*, packages(*)")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
    return { data, error }
  },

  async createUserPackage(userPackage: Omit<UserPackage, "id" | "created_at">) {
    const { data, error } = await supabase.from("user_packages").insert([userPackage]).select().single()
    return { data, error }
  },

  async updateUserPackage(id: string, updates: Partial<UserPackage>) {
    const { data, error } = await supabase.from("user_packages").update(updates).eq("id", id).select().single()
    return { data, error }
  },

  // Transactions
  async createTransaction(transaction: Omit<Transaction, "id" | "created_at">) {
    const { data, error } = await supabase.from("transactions").insert([transaction]).select().single()
    return { data, error }
  },

  async getTransactions(status?: string) {
    let query = supabase.from("transactions").select("*, users(name, email), packages(name)")

    if (status) {
      query = query.eq("status", status)
    }

    const { data, error } = await query.order("created_at", { ascending: false })
    return { data, error }
  },

  async updateTransactionStatus(id: string, status: string) {
    const updates: any = { status, updated_at: new Date().toISOString() }

    const { data, error } = await supabase.from("transactions").update(updates).eq("id", id).select().single()
    return { data, error }
  },

  // Admin Helper Functions
  async getPackageStats(packageId: string) {
    // Get package with sessions count
    const { data: packageData, error: packageError } = await supabase
      .from("packages")
      .select("*, sessions(count)")
      .eq("id", packageId)
      .single()

    if (packageError) return { data: null, error: packageError }

    // Get total questions count for all sessions in this package
    const { data: questionsCount, error: questionsError } = await supabase
      .from("questions")
      .select("id, sessions!inner(package_id)")
      .eq("sessions.package_id", packageId)

    const totalQuestions = questionsCount?.length || 0

    return {
      data: {
        ...packageData,
        total_questions: totalQuestions,
      },
      error: null,
    }
  },

  async getSessionStats(sessionId: string) {
    // Get session with questions count
    const { data: sessionData, error: sessionError } = await supabase
      .from("sessions")
      .select("*, questions(count), packages(*)")
      .eq("id", sessionId)
      .single()

    if (sessionError) return { data: null, error: sessionError }

    // Get questions breakdown by category
    const { data: questionBreakdown, error: breakdownError } = await supabase
      .from("questions")
      .select("category")
      .eq("session_id", sessionId)

    const breakdown = {
      TWK: questionBreakdown?.filter((q) => q.category === "TWK").length || 0,
      TIU: questionBreakdown?.filter((q) => q.category === "TIU").length || 0,
      TKP: questionBreakdown?.filter((q) => q.category === "TKP").length || 0,
    }

    return {
      data: {
        ...sessionData,
        question_breakdown: breakdown,
      },
      error: null,
    }
  },
}
