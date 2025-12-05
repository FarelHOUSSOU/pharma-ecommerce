// Payment provider interfaces and utilities for different payment methods

export interface PaymentInitRequest {
  orderId: string
  amount: number
  email: string
  fullName: string
  phone: string
}

export interface PaymentResponse {
  success: boolean
  transactionId?: string
  redirectUrl?: string
  clientSecret?: string
  error?: string
}

// PayPal Payment Handler
export class PayPalPaymentHandler {
  private clientId: string
  private clientSecret: string
  private sandbox: boolean

  constructor() {
    this.clientId = process.env.PAYPAL_CLIENT_ID || ""
    this.clientSecret = process.env.PAYPAL_CLIENT_SECRET || ""
    this.sandbox = process.env.PAYPAL_SANDBOX_MODE !== "false"
  }

  async createOrder(request: PaymentInitRequest): Promise<PaymentResponse> {
    try {
      const accessToken = await this.getAccessToken()

      const response = await fetch(
        `${this.sandbox ? "https://api.sandbox.paypal.com" : "https://api.paypal.com"}/v2/checkout/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            intent: "CAPTURE",
            purchase_units: [
              {
                amount: {
                  currency_code: "NGN",
                  value: request.amount.toFixed(2),
                },
                description: `MediCare Order`,
              },
            ],
            payer: {
              name: {
                given_name: request.fullName.split(" ")[0],
                surname: request.fullName.split(" ").slice(1).join(" "),
              },
              email_address: request.email,
            },
            return_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/checkout/paypal-return`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/checkout`,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        return { success: false, error: data.message || "PayPal order creation failed" }
      }

      return {
        success: true,
        transactionId: data.id,
        redirectUrl: data.links.find((link: any) => link.rel === "approve")?.href,
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  private async getAccessToken(): Promise<string> {
    const response = await fetch(
      `${this.sandbox ? "https://api.sandbox.paypal.com" : "https://api.paypal.com"}/v1/oauth2/token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${Buffer.from(`${this.clientId}:${this.clientSecret}`).toString("base64")}`,
        },
        body: "grant_type=client_credentials",
      },
    )

    const data = await response.json()
    return data.access_token
  }
}

// MTN Mobile Money Handler
export class MTNPaymentHandler {
  private apiKey: string
  private apiUrl: string

  constructor() {
    this.apiKey = process.env.MTN_API_KEY || ""
    this.apiUrl = process.env.MTN_API_URL || "https://sandbox.moov.ng/api/v1"
  }

  async initiatePayment(request: PaymentInitRequest): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          type: "mtn",
          amount: request.amount,
          currency: "NGN",
          phone: request.phone,
          email: request.email,
          customerName: request.fullName,
          metadata: {
            orderId: request.orderId,
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        return { success: false, error: data.message || "MTN payment initiation failed" }
      }

      return {
        success: true,
        transactionId: data.transactionId,
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }
}

// Moov Money Handler
export class MoovPaymentHandler {
  private apiKey: string
  private apiUrl: string

  constructor() {
    this.apiKey = process.env.MOOV_API_KEY || ""
    this.apiUrl = process.env.MOOV_API_URL || "https://sandbox.moov.ng/api/v1"
  }

  async initiatePayment(request: PaymentInitRequest): Promise<PaymentResponse> {
    try {
      const response = await fetch(`${this.apiUrl}/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          type: "moov",
          amount: request.amount,
          currency: "NGN",
          phone: request.phone,
          email: request.email,
          customerName: request.fullName,
          metadata: {
            orderId: request.orderId,
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        return { success: false, error: data.message || "Moov payment initiation failed" }
      }

      return {
        success: true,
        transactionId: data.transactionId,
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }
}
