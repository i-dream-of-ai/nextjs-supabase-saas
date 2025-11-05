# NextJs SaaS Starter Template

<img width="1122" alt="image" src="https://github.com/user-attachments/assets/63e761c4-aece-47c2-a320-f1cc18bf916b">

<img width="920" alt="image" src="https://github.com/user-attachments/assets/55384d22-cd09-46e4-b92d-e535b7d948fd">
<img width="1115" alt="image" src="https://github.com/user-attachments/assets/9ec724e6-d46f-4849-a790-efca329d1102">
<img width="1115" alt="image" src="https://github.com/user-attachments/assets/c5c1a61b-7ff3-49fd-9dea-8104026dd1e6">
<img width="1141" alt="image" src="https://github.com/user-attachments/assets/06559a5a-ca19-40bb-bf00-d3d2cbd94ee1">


This is the ultimate [Next.js](https://nextjs.org/) SAAS starter kit that includes a landing page, integrations with Supabase auth (OAuth, forgot password, etc), PostgreSQL with DrizzleORM and Stripe to collect payments, setup subscriptions and allow users to manage their billing.

## Features

- ✅ Full authentication flow (sign up, sign in, logout, forgot password, password reset)
- ✅ OAuth with Google and GitHub
- ✅ Stripe Pricing Table with Customer Sessions for subscription management
- ✅ Stripe Customer Portal for users to manage billing settings
- ✅ Protected routes under `/dashboard` with automatic redirects
- ✅ Drizzle ORM with PostgreSQL integration
- ✅ Tailwind CSS with shadcn/ui components
- ✅ Stripe webhooks with signature verification
- ✅ Automatic user redirect flow (new users → subscribe, existing users → dashboard)
- ✅ TypeScript with full type safety

## What's Included

This template provides a complete SaaS application structure:

- **Authentication System**: Complete auth flow with Supabase (email/password + OAuth)
- **Subscription Management**: Stripe integration with pricing tables and customer portal
- **Database**: PostgreSQL with Drizzle ORM, including user and subscription tables
- **Protected Routes**: Automatic redirects based on auth and subscription status
- **Type Safety**: Full TypeScript coverage with proper typing for Stripe components
- **Webhook Handling**: Secure webhook endpoint with signature verification
- **UI Components**: Pre-built with Tailwind CSS and shadcn/ui
- **Error Handling**: Proper error boundaries and user feedback

## Getting Started

As we will be setting up both dev and prod environments, use `.env.local` for local development and `.env` for production environments.

### Setup Supabase

1. Create a new project on [Supabase](https://app.supabase.io/)
2. Get your Project URL and anon/public key from Settings → API
3. Add these to your `.env.local` file:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_WEBSITE_URL=http://localhost:3000
```

![image](https://github.com/user-attachments/assets/c8eb5236-96f1-4824-9998-3c54a4bcce12)

**Note:** `NEXT_PUBLIC_WEBSITE_URL` is used for OAuth redirects. Set it to your production URL when deploying.

#### Setup Google OAuth Social Auth

1. Follow these [instructions](https://supabase.com/docs/guides/auth/social-login/auth-google?queryGroups=environment&environment=server) to set up Google OAuth
2. Add credentials to your `.env.local` file:

```bash
GOOGLE_OAUTH_CLIENT_ID=your-client-id
GOOGLE_OAUTH_CLIENT_SECRET=your-client-secret
```

#### Setup GitHub OAuth Social Auth

1. Follow these [instructions](https://supabase.com/docs/guides/auth/social-login/auth-github?queryGroups=environment&environment=server) to set up GitHub OAuth
2. Add credentials to your `.env.local` file:

```bash
GITHUB_OAUTH_CLIENT_ID=your-client-id
GITHUB_OAUTH_CLIENT_SECRET=your-client-secret
```

**Authentication Flow:**
- New users (OAuth or email signup) → redirected to `/subscribe` to choose a plan
- Existing users (OAuth or email login) → redirected to `/dashboard`
- Users without a plan trying to access `/dashboard` → redirected to `/subscribe`
- Unauthenticated users → redirected to `/login`

### Setup Postgres DB
You can use any Postgres db with this boilerplate code. Feel free to use [Vercel's Marketplace](https://vercel.com/marketplace) to browse through a collection of first-party services to add to your Vercel project.

Add `DATABASE_URL` to `.env` file e.g `postgresql://${USER}:${PASSWORD}@xxxx.us-east-2.aws.neon.tech/saas-template?sslmode=require`
### Setup OAuth with Social Providers

#### Setup redirect url
1. Go to Supabase dashboard
2. Go to Authentication > Url Configuration
3. Place production url into "Site URL".
<img width="1093" alt="image" src="https://github.com/user-attachments/assets/c10a5233-ad47-4005-b9ae-ad80fc626022">



### Setup Stripe

In order to collect payments and setup subscriptions for your users, we will be making use of [Stripe Checkout](https://stripe.com/payments/checkout), [Stripe Pricing Tables](https://docs.stripe.com/payments/checkout/pricing-table) with Customer Sessions, and [Stripe Webhooks](https://docs.stripe.com/webhooks).

#### Step 1: Get API Keys

1. [Register for Stripe](https://dashboard.stripe.com/register)
2. Get your `STRIPE_SECRET_KEY` from the [API Keys page](https://dashboard.stripe.com/test/apikeys)
3. Add it to your `.env.local` file. Stripe has both Test and Production API keys. Use Test mode while developing.

![image](https://github.com/user-attachments/assets/01da4beb-ae1d-45df-9de8-ca5e2b2c3470)

#### Step 2: Create Products

1. Open `stripeSetup.ts` and customize your product plans (name, price, features)
2. Run `npm run stripe:setup` to create products in Stripe
3. Verify products were created in [Stripe Dashboard → Products](https://dashboard.stripe.com/test/products)

#### Step 3: Create Pricing Table

1. [Create a new Pricing Table](https://dashboard.stripe.com/test/pricing-tables) and add your newly created products
2. **Important:** Configure the "After checkout" settings:
   - **Success URL**: `http://localhost:3000/dashboard?session_id={CHECKOUT_SESSION_ID}` (for local dev)
   - **Cancel URL**: `http://localhost:3000/subscribe` (for local dev)
   - For production, replace `http://localhost:3000` with your production URL
3. Copy your Pricing Table ID and Publishable Key

![image](https://github.com/user-attachments/assets/3b1a53d3-d2d4-4523-9e0e-87b63d9108a8)

#### Step 4: Add Environment Variables

Add these to your `.env.local` file:

```bash
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID=prctbl_...
```

**Optional for Production:** Add webhook secret for signature verification:
```bash
STRIPE_WEBHOOK_SECRET=whsec_...
```

Your pricing table should now be set up! Users will be redirected to `/dashboard` after successful payment.

### Setup Database
This boilerplate uses Drizzle ORM to interact with a PostgresDb. 

Before we start, please ensure that you have `DATABASE_URL` set.

To create the necessary tables to start, run `npm run db:migrate`

#### To alter or add a table
1. navigate to `/utils/db/schema.ts`
2. Edit/add a table
3. run `npm run db:generate` to generate migration files
4. run `npm run db:migrate` to apply migration

## Running the Application

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Run database migrations:
```bash
npm run db:migrate
```

3. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser

## Environment Variables Summary

Here's a complete list of all required environment variables for `.env.local`:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_JWT_SECRET=your-jwt-secret

# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Application
NEXT_PUBLIC_WEBSITE_URL=http://localhost:3000

# OAuth (optional)
GOOGLE_OAUTH_CLIENT_ID=your-google-client-id
GOOGLE_OAUTH_CLIENT_SECRET=your-google-client-secret
GITHUB_OAUTH_CLIENT_ID=your-github-client-id
GITHUB_OAUTH_CLIENT_SECRET=your-github-client-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID=prctbl_...
STRIPE_WEBHOOK_SECRET=whsec_... # Optional for production
```

### Setup Stripe Webhooks for Local Development

To receive webhook events from Stripe while developing locally, follow these steps:

1. **Install the Stripe CLI**
   Download and install the [Stripe CLI](https://docs.stripe.com/stripe-cli) if you haven't already. This tool allows your local server to receive webhook events from Stripe.

2. **Start the webhook listener**
   Run the following command to forward Stripe events to your local server:

   ```bash
   npm run stripe:listen
   ```

   This command starts the Stripe CLI in listening mode and forwards incoming webhook events to `http://localhost:3000/webhook/stripe`.

3. **Copy the webhook signing secret**
   The CLI will output a webhook signing secret. Add it to your `.env.local`:

   ```bash
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

**Webhook Events Handled:**
- `customer.subscription.created` - Updates user's plan in database
- `customer.subscription.updated` - Updates user's subscription changes
- `customer.subscription.deleted` - Removes user's plan when cancelled

## Troubleshooting

### Stripe Checkout Not Redirecting Back

If the Stripe checkout page doesn't redirect back after payment:

1. Go to [Stripe Dashboard → Pricing Tables](https://dashboard.stripe.com/test/pricing-tables)
2. Click Edit on your pricing table
3. Scroll to **"After checkout"** section
4. Set:
   - **Success URL**: `http://localhost:3000/dashboard?session_id={CHECKOUT_SESSION_ID}`
   - **Cancel URL**: `http://localhost:3000/subscribe`
5. Save changes

The Dashboard settings override HTML attributes when using Customer Sessions.

### Hydration Errors

If you see hydration errors in the console, make sure:
- You're not using `window` or browser-specific APIs during server-side rendering
- All environment variables use `process.env` instead of dynamic runtime values
- Nested layouts don't include `<html>` or `<body>` tags (only root layout should have these)

### Database Connection Issues

Make sure your `DATABASE_URL` includes the `?sslmode=require` parameter for Supabase/Neon databases:

```bash
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
``` 

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

### Pre-Deployment Checklist

Before deploying to production:

1. **Update Environment Variables**
   - Set all environment variables in Vercel dashboard
   - Update `NEXT_PUBLIC_WEBSITE_URL` to your production domain
   - Use production Stripe keys instead of test keys
   - Set `STRIPE_WEBHOOK_SECRET` from production webhook endpoint

2. **Update Stripe Settings**
   - Switch Stripe Dashboard to production mode
   - Update Pricing Table redirect URLs to production URLs:
     - Success URL: `https://yourdomain.com/dashboard?session_id={CHECKOUT_SESSION_ID}`
     - Cancel URL: `https://yourdomain.com/subscribe`
   - Create production webhook endpoint pointing to `https://yourdomain.com/webhook/stripe`
   - Configure webhook to listen for subscription events

3. **Update Supabase Settings**
   - Add production URL to Supabase "Site URL" in Authentication settings
   - Update OAuth redirect URLs for Google/GitHub to use production domain

4. **Database**
   - Ensure production database is set up and migrations are run
   - Verify `DATABASE_URL` is correct and includes SSL mode

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Recent Updates

This template includes the following improvements:

- ✅ Fixed Stripe Customer Sessions integration with proper redirect handling
- ✅ Added webhook signature verification for security
- ✅ Implemented smart redirect logic (new users → subscribe, existing → dashboard)
- ✅ Fixed hydration errors in dashboard layout
- ✅ Added comprehensive authentication guards on all protected routes
- ✅ Improved error handling throughout the application
- ✅ Added TypeScript definitions for Stripe web components
- ✅ Updated to work with Next.js 15+ and React 19

## Support

For issues or questions:
- Check the Troubleshooting section above
- Review [Next.js Documentation](https://nextjs.org/docs)
- Review [Stripe Documentation](https://stripe.com/docs)
- Review [Supabase Documentation](https://supabase.com/docs)
