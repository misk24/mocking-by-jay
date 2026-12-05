# Mocking by Jay

Website for an independent record label. A landing page presents the artists, with a playable track for each, and two booking forms: one for booking an artist, one for booking studio time.

Built with Next.js (App Router), React 19, Tailwind CSS 4, react-hook-form + Zod, and Resend for email.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

| Script              | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Production build                |
| `npm run lint`      | Run ESLint                      |
| `npm run typecheck` | Run the TypeScript compiler     |

## Environment variables

| Variable             | Required | Purpose                                                              |
| -------------------- | -------- | -------------------------------------------------------------------- |
| `RESEND_API_KEY`     | Yes      | Resend API key used to send booking emails                           |
| `BOOKING_EMAIL_TO`   | Yes      | Inbox that receives artist booking requests                          |
| `BOOKING_EMAIL_FROM` | No       | Sender address. Defaults to `onboarding@resend.dev`, Resend's shared test sender. Use an address on a verified domain in production. |

## Project structure

```
app/                  Routes and metadata. Pages stay thin and compose components.
components/
  landing/<section>/  One folder per landing section: component, constant (copy and data), type
  booking/            Booking forms, each with its own schema; booking-shell.tsx is the shared page frame
  form/               Reusable react-hook-form fields (text, textarea, select, date, checkbox)
  layout/             Header and footer
  motion/             Reveal, the scroll-in animation
  ui/                 shadcn/ui primitives
constants/            Site-wide copy and nav links
hooks/                Shared hooks
lib/                  Utilities and the Resend client
```

### Conventions

- Page copy and data live in each section's `constant.ts`, so wording changes don't touch markup.
- Form fields take a `name` and read the form from `<Form>`, so no `control` prop is passed around.
- Components are server components unless they need state or browser APIs. Animation goes through `Reveal` so sections stay on the server.

## Booking flow

The artist form validates in the browser with Zod, then calls the `submitArtistBooking` server action (`components/booking/artist/action.ts`), which validates again and emails the request through Resend. The visitor's email is set as the reply-to address.

The studio form validates and shows a confirmation, but does not send anything yet.
