import { snap } from '@/lib/midtrans'

export async function POST() {
  const parameter = {
    transaction_details: {
      order_id: 'order-' + Date.now(),
      gross_amount: 100000
    },
    credit_card: { secure: true }
  }

  const transaction = await snap.createTransaction(parameter)

  return Response.json({ token: transaction.token })
}
