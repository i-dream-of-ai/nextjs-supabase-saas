import { NextResponse } from 'next/server';
// The client you created from the Server-Side Auth instructions
import { createClient } from '@/utils/supabase/server';
import { createStripeCustomer } from '@/utils/stripe/api';
import { db } from '@/utils/db/db';
import { usersTable } from '@/utils/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/';

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      // check to see if user already exists in db
      const checkUserInDB = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, user!.email!));
      const isUserInDB = checkUserInDB.length > 0;
      let redirectPath = next;

      if (!isUserInDB) {
        // create Stripe customers
        const stripeID = await createStripeCustomer(
          user!.id,
          user!.email!,
          user!.user_metadata.full_name
        );
        // Create record in DB
        await db
          .insert(usersTable)
          .values({
            id: user!.id,
            name: user!.user_metadata.full_name,
            email: user!.email!,
            stripe_id: stripeID,
            plan: 'none',
          });
        // Redirect new users to subscribe page
        redirectPath = '/subscribe';
      } else {
        // Redirect existing users to dashboard (unless 'next' was specified)
        redirectPath = next === '/' ? '/dashboard' : next;
      }

      const forwardedHost = request.headers.get('x-forwarded-host'); // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === 'development';
      if (isLocalEnv) {
        // we can be sure that there is no load balancer in between, so no need to watch for X-Forwarded-Host
        return NextResponse.redirect(`${origin}${redirectPath}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${redirectPath}`);
      } else {
        return NextResponse.redirect(`${origin}${redirectPath}`);
      }
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
