import { createClient } from "@supabase/supabase-js"

// Database configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "your-supabase-url"
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "your-supabase-key"

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database types
export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: "user" | "admin"
  created_at: string
  updated_at: string
}

export interface Package {
  id: string
  name: string
  slug: string
  original_price: number
  price: number
  features: string[]
  duration_months: number
  tryout_count: number
  is_popular: boolean
  is_active: boolean
  created_at: string
}

export interface Question {
  id: string
  category: "TWK" | "TIU" | "TKP"
  sub_category: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  option_e: string
  correct_answer: "A" | "B" | "C" | "D" | "E"
  explanation: string
  difficulty: "easy" | "medium" | "hard"
  is_active: boolean
  created_at: string
}

export interface TryoutSession {
  id: string
  name: string
  description: string
  duration_minutes: number
  total_questions: number
  twk_count: number
  tiu_count: number
  tkp_count: number
  passing_grade_twk: number
  passing_grade_tiu: number
  passing_grade_tkp: number
  is_active: boolean
  created_at: string
}

export interface UserAnswer {
  id: string
  user_id: string
  tryout_session_id: string
  question_id: string
  selected_answer: "A" | "B" | "C" | "D" | "E" | null
  is_flagged: boolean
  answered_at: string
}

export interface TryoutResult {
  id: string
  user_id: string
  tryout_session_id: string
  twk_score: number
  tiu_score: number
  tkp_score: number
  total_score: number
  twk_status: "LULUS" | "TIDAK LULUS"
  tiu_status: "LULUS" | "TIDAK LULUS"
  tkp_status: "LULUS" | "TIDAK LULUS"
  overall_status: "LULUS" | "TIDAK LULUS"
  rank: number
  completed_at: string
}

export interface Transaction {
  id: string
  user_id: string
  package_id: string
  amount: number
  payment_method: string
  payment_proof: string | null
  status: "pending" | "verified" | "rejected"
  verified_by: string | null
  verified_at: string | null
  created_at: string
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
      .eq("is_active", true)
      .order("price", { ascending: true })
    return { data, error }
  },

  async getPackageBySlug(slug: string) {
    const { data, error } = await supabase.from("packages").select("*").eq("slug", slug).eq("is_active", true).single()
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

  // Questions
  async getQuestions(filters?: { category?: string; difficulty?: string }) {
    let query = supabase.from("questions").select("*").eq("is_active", true)

    if (filters?.category) {
      query = query.eq("category", filters.category)
    }
    if (filters?.difficulty) {
      query = query.eq("difficulty", filters.difficulty)
    }

    const { data, error } = await query.order("created_at", { ascending: false })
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
    const { data, error } = await supabase.from("questions").update({ is_active: false }).eq("id", id)
    return { data, error }
  },

  // Tryout Sessions
  async getTryoutSessions() {
    const { data, error } = await supabase
      .from("tryout_sessions")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
    return { data, error }
  },

  async getTryoutSessionById(id: string) {
    const { data, error } = await supabase.from("tryout_sessions").select("*").eq("id", id).single()
    return { data, error }
  },

  async createTryoutSession(session: Omit<TryoutSession, "id" | "created_at">) {
    const { data, error } = await supabase.from("tryout_sessions").insert([session]).select().single()
    return { data, error }
  },

  // User Answers
  async saveUserAnswer(answer: Omit<UserAnswer, "id" | "answered_at">) {
    const { data, error } = await supabase
      .from("user_answers")
      .upsert([{ ...answer, answered_at: new Date().toISOString() }], {
        onConflict: "user_id,tryout_session_id,question_id",
      })
      .select()
      .single()
    return { data, error }
  },

  async getUserAnswers(userId: string, tryoutSessionId: string) {
    const { data, error } = await supabase
      .from("user_answers")
      .select("*, questions(*)")
      .eq("user_id", userId)
      .eq("tryout_session_id", tryoutSessionId)
    return { data, error }
  },

  // Tryout Results
  async saveTryoutResult(result: Omit<TryoutResult, "id">) {
    const { data, error } = await supabase.from("tryout_results").insert([result]).select().single()
    return { data, error }
  },

  async getTryoutResult(userId: string, tryoutSessionId: string) {
    const { data, error } = await supabase
      .from("tryout_results")
      .select("*, tryout_sessions(*)")
      .eq("user_id", userId)
      .eq("tryout_session_id", tryoutSessionId)
      .single()
    return { data, error }
  },

  async getUserTryoutHistory(userId: string) {
    const { data, error } = await supabase
      .from("tryout_results")
      .select("*, tryout_sessions(*)")
      .eq("user_id", userId)
      .order("completed_at", { ascending: false })
    return { data, error }
  },

  async getLeaderboard(tryoutSessionId: string) {
    const { data, error } = await supabase
      .from("tryout_results")
      .select("*, users(name)")
      .eq("tryout_session_id", tryoutSessionId)
      .order("total_score", { ascending: false })
      .limit(100)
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

  async updateTransactionStatus(id: string, status: string, verifiedBy?: string) {
    const updates: any = { status }
    if (verifiedBy) {
      updates.verified_by = verifiedBy
      updates.verified_at = new Date().toISOString()
    }

    const { data, error } = await supabase.from("transactions").update(updates).eq("id", id).select().single()
    return { data, error }
  },
}
