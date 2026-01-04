Payments / Subscribe Page

A basic `Subscribe` page and a demo `SubscribeForm` component were added at `src/pages/Subscribe.jsx` and `src/components/SubscribeForm.jsx` respectively. The checkout handler in `SubscribeForm` is a placeholder to demonstrate flow; replace it with a real integration (e.g., Stripe Checkout or Payment Intents) for production.

Quick steps to integrate Stripe as an example:

1. Install Stripe SDKs: `npm install @stripe/stripe-js` and add a server endpoint using `stripe` on the backend.
2. Create a backend route that returns a Checkout Session ID or Payment Intent.
3. In `SubscribeForm.jsx`, call that backend route on checkout and redirect the user to Stripe Checkout or confirm the payment intent with the returned client secret.
4. Test in Stripe's test mode and handle webhooks for subscription lifecycle events.

Remove the demo timeout in `SubscribeForm.jsx` once real payment logic is implemented.