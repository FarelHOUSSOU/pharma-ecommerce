import { type NextRequest, NextResponse } from "next/server"

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY)

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount, email } = await request.json()

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount),
      currency: "ngn",
      metadata: {
        orderId,
      },
      receipt_email: email,
    })

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
