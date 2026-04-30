import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

// Initialize Stripe with the secret key from environment variables
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock", {
  apiVersion: "2026-04-22.dahlia",
});

export async function POST(req: NextRequest) {
  try {
    const { items } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    // Build Stripe line items from our cart
    const lineItems = items.map((item: {
      id: string;
      name: string;
      brand: string;
      price: number;
      quantity: number;
      imageUrl?: string | null;
    }) => ({
      price_data: {
        currency: "mxn",
        product_data: {
          name: `${item.brand} - ${item.name}`,
          images: item.imageUrl ? [item.imageUrl] : [],
        },
        // Stripe uses cents/centavos, so multiply by 100
        unit_amount: Math.round(item.price * 1.16 * 100), // price already includes markup, add IVA here
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      currency: "mxn",
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/carrito`,
      metadata: {
        source: "trapura_web",
      },
      // Collect shipping address for delivery
      shipping_address_collection: {
        allowed_countries: ["MX"],
      },
      // Allow OXXO payments for Mexico
      payment_method_options: {
        oxxo: {
          expires_after_days: 3,
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Error al crear la sesión de pago." },
      { status: 500 }
    );
  }
}
