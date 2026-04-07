import { createClient } from '@supabase/supabase-js'

export async function POST(req) {
  const body = await req.json()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )

  const { phone, message, send_at } = body

  await supabase.from('messages').insert([
    { phone, message, send_at, status: 'pending' }
  ])

  return Response.json({ ok: true })
}
