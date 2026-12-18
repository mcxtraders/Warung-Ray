# Warung-Ray

Digital game top-up and digital goods storefront.

## Current phase: interactive simulation

The first UI prototype includes:
- Liquid Glass-inspired responsive storefront
- Raycoin (RC) demo wallet and simulated balance top-up
- Search and category filters
- Demo login interaction
- Simulated checkout with RC balance deduction
- Demo store-management panel for banner copy and product creation

## Run locally

Requirements: Node.js 20.9+

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important limitations

This phase is a front-end simulation only. Login is not a real account system, balances are held in browser memory, and the management panel is not protected by server-side roles. Do not use it for real payments or fulfillment. The next phase should add persistent storage, secure authentication, owner-controlled admin permissions, audit logs, and validated server-side transactions before any live launch.

Payment gateway and supplier integrations are intentionally not configured.
