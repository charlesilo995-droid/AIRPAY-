# AIRPAY — Clean Rebuild

This branch is the clean starting point for the AIRPAY rebuild.

## Rebuild principles
- Build and test authentication before wallet features.
- Keep API credentials in Cloudflare Worker secrets; never commit secrets.
- Use a dedicated database binding and migrations before storing user or transaction data.
- Integrate payment, airtime and bill providers only after sandbox testing and documented verification.
- Do not represent demo balances as real money.
- No live transfers, deposits, card processing or bill payments are enabled in this foundation.

## Current stage
The Worker serves a minimal AIRPAY welcome page and a `GET /health` endpoint. Authentication and all financial routes are intentionally not implemented yet.

## Local checks
Run the Cloudflare Worker locally with Wrangler, then check:
- `GET /` — welcome page
- `GET /health` — JSON health response
