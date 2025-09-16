// app/api/stripe/create-trial/route.ts
import { auth } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { email, name } = await request.json();

    // Create Stripe customer
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        clerk_user_id: userId,
      },
    });

    // Create a free trial subscription (you'll need to create a product/price in Stripe first)
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [
        {
          price: process.env.STRIPE_PRICE_ID_TRIAL!, // Your trial price ID
        },
      ],
      trial_period_days: 14,
      metadata: {
        clerk_user_id: userId,
      },
    });

    // Update user in Supabase with Stripe info
    const { error: updateError } = await supabase
      .from("users")
      .update({
        stripe_customer_id: customer.id,
        stripe_subscription_id: subscription.id,
        subscription_status: "trialing",
        trial_ends_at: new Date(subscription.trial_end! * 1000).toISOString(),
      })
      .eq("clerk_user_id", userId);

    if (updateError) {
      console.error("Failed to update user with Stripe info:", updateError);
      // You might want to handle this error more gracefully
    }

    return NextResponse.json({
      customerId: customer.id,
      subscriptionId: subscription.id,
      trialEnd: subscription.trial_end,
    });
  } catch (error) {
    console.error("Stripe trial creation error:", error);
    return NextResponse.json(
      { error: "Failed to create trial" },
      { status: 500 }
    );
  }
}
