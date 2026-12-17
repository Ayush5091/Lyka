import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | undefined
function admin() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) throw new Error('Missing Supabase server settings')
    return client ??= createClient(url, key, { auth: { persistSession: false } })
}

export const supabaseAdmin = {
    from: (table: string) => admin().from(table),
    rpc: (name: string, args: Record<string, unknown>) => admin().rpc(name, args),
}
