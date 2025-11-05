import { db } from '@/utils/db/db';
import { usersTable } from '@/utils/db/schema';
import { eq } from 'drizzle-orm';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-10-29.clover',
});

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  let event: Stripe.Event;

  try {
    // Verify webhook signature (only in production with webhook secret)
    if (process.env.STRIPE_WEBHOOK_SECRET && signature) {
      event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET);
    } else {
      // For development without webhook secret
      event = JSON.parse(body);
    }

    // NOTE: handle other event types as you need
    switch (event.type) {
      case 'customer.subscription.created':
        console.log('Subscription created');
        console.log('event:', event);
        await db
          .update(usersTable)
          .set({ plan: (event.data.object as Stripe.Subscription).id })
          .where(
            eq(usersTable.stripe_id, (event.data.object as Stripe.Subscription).customer as string)
          );
        break;

      case 'customer.subscription.updated':
        console.log('Subscription updated');
        await db
          .update(usersTable)
          .set({ plan: (event.data.object as Stripe.Subscription).id })
          .where(
            eq(usersTable.stripe_id, (event.data.object as Stripe.Subscription).customer as string)
          );
        break;

      case 'customer.subscription.deleted':
        console.log('Subscription deleted');
        await db
          .update(usersTable)
          .set({ plan: undefined })
          .where(
            eq(usersTable.stripe_id, (event.data.object as Stripe.Subscription).customer as string)
          );
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Webhook error:', err);
    return new Response(`Webhook error: ${err instanceof Error ? err.message : 'Unknown error'}`, {
      status: 400,
    });
  }
}
