# GG Barbearia

A barbershop interface prototype built with React, TypeScript, Vite, and Tailwind CSS.

> **Status: prototype.** Verify the current screens and behavior before describing this as a production booking system.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

The development server uses port 3000. Build with `npm run build`; preview the build with `npm run preview`. Run `npm run lint` for the TypeScript check.

## Project structure

- `src/App.tsx` — application entry component.
- `src/components/` — page sections, navigation, gallery, and booking interface components.
- `src/data/barberData.ts` — content and demonstration data.
- `src/index.css` — global styling.

## Data and publication checks

Before presenting or deploying the prototype, verify that:

- Phone numbers, address, opening hours, prices, testimonials, and booking details are accurate and authorized.
- Any images and brand assets may be published.
- Demonstration content is clearly distinguished from real customer or business information.
- A booking action does not imply that an appointment was confirmed unless a real booking backend exists.

Do not add real customer data or private business information to this repository.

## Quality checks

GitHub Actions runs the TypeScript check and production build on pushes and pull requests to `main`. A successful build does not replace manual testing of the booking flow and responsive layouts.

## Learning notes

After reviewing a change, document one component or interaction I can explain, the modification I made, and how I verified it. Describe only contributions I personally made and understand.
