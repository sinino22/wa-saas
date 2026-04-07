export async function POST(req) {
  const body = await req.json()

  if (body.transaction_status === 'settlement') {
    // update DB: user jadi premium
  }

  return Response.json({ ok: true })
}
