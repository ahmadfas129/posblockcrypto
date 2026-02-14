import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = headers().get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'No signature' },
      { status: 400 }
    );
  }

  try {
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || ''
    );

    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        
        // Update subscription status
        await prisma.subscription.updateMany({
          where: { stripeSessionId: session.id },
          data: { status: 'active' },
        });
        break;

      case 'customer.subscription.deleted':
        const subscription = event.data.object;
        
        // Update subscription status to cancelled
        await prisma.subscription.updateMany({
          where: { stripeSessionId: subscription.id },
          data: { status: 'cancelled' },
        });
        break;
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook error' },
      { status: 400 }
    );
  }
}
