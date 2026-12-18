# Foundry Finn production release · December 18, 2026

The approved Foundry Finn landing is the first screen at / and /finn. The public sample at /plans/sample includes the complete downloadable HTML report. The report creation path at /finn/app uses existing sign-in and checks each new plan before saving it. No payment, subscription, database migration, email service, or provider changes are required.

Verification: run npm ci, npm test, npm run typecheck, and the Vercel build in vercel.json. The preview-only QA fixture does not take the place of a production model. Confirm the landing, sample export, protected saved plans, and privacy and terms routes before promoting.
