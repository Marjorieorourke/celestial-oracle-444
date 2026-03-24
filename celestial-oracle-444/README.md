# Celestial Oracle 444

Celestial Oracle 444 is a subscription-based spiritual reflection app built with Next.js, Prisma, Stripe, NextAuth, and OpenAI.

This cleaned export removes the oracle card deck entirely. Readings are generated from:
- the user's question
- selected guide persona
- tradition lens
- optional quantum reflection layer
- memory profile

## Features
- Free trial + paid subscriptions
- AI-generated grounded reflections
- Journal persistence
- Reading history
- Landing page + waitlist
- Stripe checkout + portal + webhook routes
- Server-side trial metering

## Setup
1. Copy `.env.example` to `.env.local`
2. Install dependencies: `npm install`
3. Run migrations: `npm run db:migrate`
4. Start development: `npm run dev`
