# JL Insurance, LLC | Independent Insurance Agency Website (Grants Pass, OR)

Calm, editorial single-page website for **JL Insurance, LLC** in Grants Pass, Oregon. Built with React 19, TypeScript, Vite, and Tailwind CSS v4 using the `studio-demo-website` Calm Advisory archetype while preserving 100% of the original agency functionality and adding Policyholder self-service tools.

## Features

- **Live Pacific Time Office Status**: Automatically tracks Grants Pass business hours (`America/Los_Angeles`, including Thursday 10:30 AM opening) in both the top utility bar and Headquarters section.
- **8 Southern Oregon Coverage Lines (`#coverage`)**: Category-filterable cards (`Personal`, `Commercial & SAIF`, `Boat, RV & Specialty`, `Umbrella & Health`) that pre-select matching underwriting blocks in the Quote Intake form.
- **24+ Independent Carrier Directory (`#carriers`)**: Filterable by category (`Personal`, `Commercial`, `Pacific NW Regional`, `Specialty & Recreation`) with live text search plus an **Independent vs. Captive Agent** comparison table.
- **Grants Pass Advisory Team & Office (`#team`)**: Natural-light advisor portraits for Jeff Fogelquist (`NPN #7401892`), Austin Milligan, Ashton Thompson, and Renee Andrews with 1-click advisor pre-selection, live office hours, and an offline Grants Pass street map (`820 NE 7th St, Suite 1`).
- **Direct-to-Underwriting Quote Intake (`#quote`)**: Conditional dynamic underwriting fields for Auto, Home/Landlord, Commercial/SAIF, Boat/RV/Motorcycle, and Umbrella/Health, preferred callback window picker, `formsubmit.co` live dispatch, formatted intake dossier preview with `mailto:` and copy actions, plus a 1-click **Preview sample dossier** demo trigger.
- **JL Coverage Concierge (Tier 2 AI Drawer)**: Preserves live Cloudflare Worker backend integration (`workerEndpoint`), session history, quick prompts, and 1-click **Auto-fill quote form** handoff, enhanced with a smart Grants Pass local knowledge fallback when offline.
- **Encrypted Policyholder Portal (`PolicyholderPortalModal`)**: Passwordless sign-in + 1-click demo account featuring active policy tracking, Oregon Auto ID Card preview, same-morning **Certificate of Insurance (COI)** request submission, and a **24/7 Direct Carrier Claims Directory**.
- **Coverage Guide Slide-Over Drawer & Inline FAQs**: Instant access to all 6 plain-English quoting answers from the top bar, mobile menu, or Reviews section.

## Getting Started

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

Customize agency details, carriers, advisors, reviews, FAQs, and AI Concierge config in `src/data/agencyData.ts`.
