export default function StripePricingTable({
  checkoutSessionSecret,
}: {
  checkoutSessionSecret: string | null;
}) {
  if (!checkoutSessionSecret) {
    return (
      <div className="text-center text-red-500">
        Failed to load pricing information. Please try again later.
      </div>
    );
  }

  const baseUrl = process.env.NEXT_PUBLIC_WEBSITE_URL || 'http://localhost:3000';
  const successUrl = `${baseUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}`;
  const cancelUrl = `${baseUrl}/subscribe`;

  return (
    <stripe-pricing-table
      pricing-table-id={process.env.NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID || ''}
      publishable-key={process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''}
      customer-session-client-secret={checkoutSessionSecret}
      success-url={successUrl}
      cancel-url={cancelUrl}
    ></stripe-pricing-table>
  );
}
