# AIRPAY

AIRPAY is an early-stage mobile-first wallet and telecom-services interface.

## Current status
- Responsive dashboard and navigation
- Demo wallet balance and simulated top-up / transfer flows
- Sample airtime, data and bill-payment screens
- No real payments, bank connections, airtime purchases or stored customer funds

## Deploy
The Cloudflare Worker entry point is `src/worker.js`. The current preview intentionally runs in demo mode.

## Before real launch
Integrate licensed payment and mobile-money partners, telecom/VTU aggregators, identity verification, fraud controls, transaction reconciliation, support and country-specific legal/compliance reviews. Never collect or hold customer funds through this demo.
