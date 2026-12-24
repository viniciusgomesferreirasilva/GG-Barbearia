# GG Barbearia

Barbershop interface prototype with booking-flow screens, built with React, TypeScript and Tailwind CSS.

> **Status: prototype.** The interface demonstrates the booking experience; it is not a production booking system and does not confirm real appointments.

## Stack

- React 19 and TypeScript, built with Vite
- Tailwind CSS 4
- Lucide icons and Motion for interface animation
- GitHub Actions: TypeScript check and production build

## Run locally

Requires Node.js and npm. The development server uses port 3000.

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run lint      # TypeScript check
npm run build     # production build
npm run preview   # preview the build
```

## Project structure

- `src/App.tsx` — application entry component.
- `src/components/` — page sections, navigation, gallery and booking interface components.
- `src/data/barberData.ts` — content and demonstration data.
- `src/index.css` — global styling.

## What this project demonstrates

Component-based UI work for a local-business use case: structured page sections, a multi-step booking interface and data-driven content, with CI verifying types and build.

## Limitations

- Demonstration data (prices, hours, testimonials) must be verified and authorized before any real business use.
- There is no booking backend; no appointment is actually confirmed.
- A successful build does not replace manual testing of the booking flow and responsive layouts.

## Next steps

- Publish a public demo and screenshots.
- Add tests for the booking flow states.
- Decide whether to connect a real booking backend or keep it as a UI prototype.
