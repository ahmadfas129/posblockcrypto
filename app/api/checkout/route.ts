import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

const plans = {
  starter: { price: 19, name: 'Starter' },
  pro: { price: 49, name: 'Pro' },
  enterprise: { price: 99, name: 'Enterprise' },
};

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { plan } = await req.json();

    if (!plan || !plans[plan as keyof typeof plans]) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      );
    }

    const planDetails = plans[plan as keyof typeof plans];

    // Create Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${planDetails.name} Plan`,
              description: `${planDetails.name} subscription plan for PosBlockCrypto`,
            },
            unit_amount: planDetails.price * 100,
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
      client_reference_id: session.user.id,
      metadata: {
        userId: session.user.id,
        plan: plan,
      },
    });

    // Store subscription in database
    await prisma.subscription.create({
      data: {
        userId: session.user.id,
        plan: planDetails.name,
        stripeSessionId: checkoutSession.id,
        status: 'pending',
        amount: planDetails.price,
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
