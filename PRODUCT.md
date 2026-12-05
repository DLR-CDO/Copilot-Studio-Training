# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: learners.** Non-technical Digital Realty business users taking a self-paced course to build their first agent in Microsoft Copilot Studio. They work through it alongside the real Copilot Studio portal, in a Dev environment, with a company account (`@digitalrealty.com` sign-in is required).

**Secondary, confirmed:**

- **Certificate verifiers.** Anyone checking a certificate through the public `/verify` page. They are not signed in and see only name, course, completion date, valid or expired, and final assessment score.
- **CDO admins.** The team that owns the course, exports completions as CSV from `/admin/completions`, and answers the agent support mailbox.

## Product Purpose

Copilot Studio Fundamentals: Build Your First Agent is an interactive training site. Ten modules take a learner from an empty agent to a published one, then to reading its usage analytics. Each module has a concept, build steps with screenshots, watch-outs, a try-it exercise, and a five-question quiz.

Success means **safe self-serve builders**: employees who can build and publish useful agents on their own without breaking governance rules (Dev environment first, practice data only, evaluation before publishing, no preview features in anything real). The certificate is evidence of that, not the goal.

## Positioning

The course is written for Digital Realty's own tenant and rules, not for Copilot Studio in general. Its screenshots come from the company's practice agent, its house rules are the company's governance, and its certificate is issued and verifiable by the company. Microsoft's free training (linked under Keep learning) cannot offer any of those.

## Operating Context

- Learners follow one practice agent through all ten modules, switching between this site and the Copilot Studio portal.
- Facilitators and colleagues can deep-link to a module (`/module/3`).
- Reference pages sit beside the modules: glossary, cheat sheet, resources, help, progress.
- Completion: pass all ten module quizzes at 80%. The final score is the average of best quiz scores.
- Learners type the name for their certificate once on My Certificate. It locks when the certificate is issued.
- Certificates carry an ID (`DR-CSA-XXXX-XXXX-XXXX`), a QR and verification link, and expire after 12 months. A retake issues a new ID.
- When a step does not match the learner's screen, they email the agent support team. Copilot Studio's screens change, so content freshness is ongoing work.

## Capabilities and Constraints

- React, TypeScript, Vite, Tailwind CSS, React Router. Client-side search with FlexSearch.
- Hosted on Azure Static Web Apps (Free plan) with built-in Microsoft sign-in. Every page except `/verify` and `/signed-out` requires sign-in.
- API is a single Azure Function behind `/api/*`, with Azure Table Storage for learners and certificates.
- Without the API, progress falls back to `localStorage` and no certificates are issued.
- All course copy lives in `src/content/`. Components must not hardcode course copy.
- `copilot-studio-training-guide.html` is the wording source of truth for course content.
- Screenshots live in `public/images/` and show the practice agent only. Sensitive details (agent names, field labels, scores) are blurred or cropped.
- Terminology follows the on-screen names in Copilot Studio.
- The public address is an App Service redirect to the Static Web App. Verification links depend on it staying up.

## Brand Commitments

- Name: Copilot Studio Fundamentals: Build Your First Agent. Built by CDO.
- The Digital Realty logo is in `public/assets/digital-realty-logo.png`.
- **Undecided:** no brand, voice, or visual commitments were made binding. Corporate brand guidelines have not been confirmed as a constraint.

## Evidence on Hand

- Ten modules of course content, 50 quiz questions, a glossary, house rules, and keep-learning links in `src/content/`.
- 25 portal screenshots in `public/images/`.
- Ten hand-built diagrams in `src/components/diagrams/`.
- A working certificate PDF and public verification page.
- **Absent, do not fabricate:** learner testimonials, completion numbers, satisfaction scores, and endorsements.

## Product Principles

1. **Safety is the lesson.** Governance rules are taught as part of building, at the step where they apply, not as a separate policy page.
2. **Match the learner's screen.** Steps, names, and screenshots mirror the real portal. When the portal changes, the course changes.
3. **Plain language for non-technical people.** No assumed background in development or AI.
4. **One agent, built progressively.** Every module adds a layer to the same practice agent, so progress is visible and real.
5. **The certificate must be trustworthy.** It is earned by passing, tied to a signed-in identity, checkable by anyone, and reveals nothing beyond what verification needs.

## Accessibility & Inclusion

No standard has been confirmed as a requirement. The codebase already carries automated axe checks on the build stepper and quiz, and a reduced-motion hook, so current behaviour should not regress.
