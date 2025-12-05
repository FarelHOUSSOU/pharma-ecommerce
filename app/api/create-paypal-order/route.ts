import { type NextRequest, NextResponse } from "next/server"
import { PayPalPaymentHandler } from "@/lib/payment-providers"
import { createServerClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount, email, fullName, phone } = await request.json()

    // Create order in database with pending status
    const supabase = createServerClient()
    await supabase
      .from("orders")
      .update({
        payment_method: "paypal",
        payment_status: "pending",
      })
      .eq("id", orderId)

    const paypalHandler = new PayPalPaymentHandler()
    const result = await paypalHandler.createOrder({
      orderId,
      amount,
      email,
      fullName,
      phone,
    })

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    // Store PayPal transaction ID
    await supabase
      .from("orders")
      .update({
        stripe_payment_intent_id: result.transactionId, // Reuse field for transaction ID
      })
      .eq("id", orderId)

    return NextResponse.json({
      redirectUrl: result.redirectUrl,
      transactionId: result.transactionId,
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
