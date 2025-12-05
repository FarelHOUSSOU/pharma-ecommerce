import { type NextRequest, NextResponse } from "next/server"
import { MoovPaymentHandler } from "@/lib/payment-providers"
import { createServerClient } from "@/lib/supabase/server"

export async function POST(request: NextRequest) {
  try {
    const { orderId, amount, email, fullName, phone } = await request.json()

    // Validate phone format for Moov
    if (!phone || phone.length < 10) {
      return NextResponse.json({ error: "Valid phone number required for Moov Money" }, { status: 400 })
    }

    // Create order in database
    const supabase = createServerClient()
    await supabase
      .from("orders")
      .update({
        payment_method: "moov",
        payment_status: "pending",
      })
      .eq("id", orderId)

    const moovHandler = new MoovPaymentHandler()
    const result = await moovHandler.initiatePayment({
      orderId,
      amount,
      email,
      fullName,
      phone,
    })

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    // Store transaction ID
    await supabase
      .from("orders")
      .update({
        stripe_payment_intent_id: result.transactionId,
      })
      .eq("id", orderId)

    return NextResponse.json({
      transactionId: result.transactionId,
      message: "Moov payment initiated. Please check your phone for payment prompt.",
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
