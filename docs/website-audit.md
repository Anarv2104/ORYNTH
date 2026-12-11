# Orynth landing page: audit and truthful-positioning pass

Branch: `site/truthful-positioning`. **Not for deployment without founder review.**

Evidence lives outside the repo, in `ORYNTH-worktrees/evidence/{before,after}/`. Screenshots were taken from `npm run build && npm run preview` with Playwright (system Chrome) at 1440x900 and 390x844.

## 1. Product truth used for every claim

| Capability | Status label |
|---|---|
| Identity & Passport: agent registration, Ed25519 key possession bound to identity, short-lived workload credentials with proof-of-possession, A1 attestation (authenticated self-report), Passport record `passport-read.v1` (trust state REGISTERED only) | Available in development preview |
| Full Passport lifecycle (ATTESTING, ACTIVE, REVIEW_REQUIRED, RESTRICTED, SUSPENDED, REVOKED), A2 corroboration, public verification | Planned |
| Observability & Runtime Intelligence: OpenTelemetry-based SDKs (TypeScript, Python, LangGraph adapter), Collector, persisted traces, System Pulse, Agent Graph, Decision Trail, Loop Watch, Handoff Health, Basic Blast Radius | Available in development preview |
| Decision Intelligence (shared capability, not a third product): foundational explanations | Planned ("in development"; see open question 1) |
| Decision Intelligence: advanced statistical and predictive | Vision |
| Governance | Vision |

V1 is detection-first. Orynth does not block or enforce runtime actions and does not control external tool execution (ORY-ARCH-002). The page now says so in four places: Our approach, Boundaries, FAQ, and the footer.

## 2. Section structure

Before: Hero > "Trust made simple" > ParallaxCards > About > Marquee > IdentityGap > TheShift > Marquee (duplicate) > WhatIsOrynth > BenefitsGrid > ReliabilityControl > TrustEnforcement > CTASection > HelpSection > Footer (inside `<main>`).

After: Navbar > `<main>` [Hero > Overview > ParallaxCards > About > Marquee > IdentityGap (The problem) > TheShift (Our approach) > WhatIsOrynth (#capabilities) > **PassportPreview** (#passport) > **ObservabilityPreview** (#observability) > **DecisionIntelligence** (#decisions) > BenefitsGrid (What teams can do) > TrustEnforcement (Boundaries) > ReliabilityControl (#status, Where we are) > CTASection > HelpSection (#faq)] > Footer (now a real `contentinfo` landmark).

File names were kept so the diff maps one-to-one onto the founder's components. Two names no longer describe their content: `TrustEnforcement.tsx` now renders "Boundaries" and `ReliabilityControl.tsx` now renders "Where we are". Renaming them is a safe follow-up.

| Section | Decision | Reason |
|---|---|---|
| Navbar | Refine | Pricing, Docs and API pointed at non-existent anchors; replaced with real in-page anchors. "Get Started" led nowhere, so it became "Where we are". The mobile menu was focusable while hidden; it is now `inert` when closed, has `aria-expanded`/`aria-controls`, closes on Escape, and has a 44px target. |
| Hero | Refine | "THE AI IDENTITY STANDARD" was unsupported. It now uses the **candidate** headline "Know your agents. Understand their actions. Make informed decisions." (pending founder approval), a "Development preview" marker, a plain description, and two working in-page CTAs. At 390px, "IDENTITY" used to be clipped by `pl-40`. The scroll button had no accessible name (axe critical); it is now a labelled link. |
| "Trust made simple" intro | Refine into Overview | The slogan carried no information. It now explains the two products and the one shared capability. |
| ParallaxCards | Refine | "Secure, decentralized" was unsupported. A dead "Get Started" button became a working link. Reduced motion: static and single-card. |
| About | Refine | Removed "global standard", "transact", "synthetic intelligent economies" and "verified origin, purpose and authority". Removed "Discover pricing" (no pricing exists). |
| Marquee | Refine | "VERIFIED / TRUSTED / CREDIBLE" were replaced with verbs Orynth supports (IDENTIFY / OBSERVE / EXPLAIN / INVESTIGATE). The duplicate instance was removed. It is decorative (`aria-hidden`) and stops under reduced motion. |
| IdentityGap | Refine | "Abuse cannot be prevented" implied that Orynth prevents abuse. Reframed around reconstructing what happened. Paragraphs had been `h3` elements; they are now `p`. |
| TheShift | Refine | "Systems must verify identity and authorization before anything runs" implied enforcement. Replaced with the detection-first approach. |
| WhatIsOrynth | Refine | "Every action is bound to authority" was unsupported. It now shows the three capabilities with availability labels and what users accomplish with each. |
| PassportPreview | New | A single-sided digital record (no flip, no chip or barcode, no metallic, holographic or physical-card material). Every field path is a real `passport-read.v1` path, from `AID/packages/contracts/src/passport.ts`; values are marked "Illustrative example". A1 is shown as "Authenticated self-report" with "Independent verification: Not established". There is no Passport id and no issuer field. |
| ObservabilityPreview | New | The seven required questions, an illustrative SVG Agent Graph and Blast Radius with a legend, and the six views. The caption states that reachability is not cause or impact, a handoff association is not influence, and reported behaviour is not verified fact. |
| DecisionIntelligence | New | One illustrative explanation (unmatched handoff, unreported outcome) in the five-part structure. It never says "an agent failed". |
| BenefitsGrid | Refine | "Actions are executed only within explicit authority boundaries", "built-in safeguards", "cryptographically verifiable identity checked before execution" and "without custom integrations" were all unsupported. Replaced with six things teams can do in the preview. |
| ReliabilityControl | Repurpose to "Where we are" | "Deploy identity enforcement", "MINUTES NOT MONTHS", "CONSISTENT GUARANTEES" and "ENSURES … PREDICTABLE BEHAVIOR … ENFORCED RESPONSIBILITY" were all unsupported. Now a three-column strip: preview / planned / vision. |
| TrustEnforcement | Repurpose to "Boundaries" | "Unauthorized actions are blocked at runtime" and "Execution is allowed only when permissions align…" contradict ORY-ARCH-002. Now lists what Orynth does not claim. |
| CTASection | Refine | "Explore platform" and "Read documentation" did nothing. The floating "Agent Identity: Verified" (green) and "Authority Token" cards implied verification and authority tokens. Copy now states plainly that there is no sign-up, docs or pricing yet. |
| HelpSection | Refine | The FAQ claimed "ensures only verified AI systems can operate", "does not access or store personal data" (traces are persisted and may contain whatever the agent emits), "users never pay", and "early access to selected partners"; all were replaced. The contact form's submit only called `preventDefault` and silently discarded input; it was replaced by a "Contact: Coming soon" notice. The accordion now has `aria-expanded`/`aria-controls` and a region. "Contact our dedicated support team" was removed. |
| Footer | Refine | Pricing, Docs, API, GitHub, Privacy, Terms and Contact all linked to `#`. Real anchors are now under "On this page"; the rest are plain text marked "(coming soon)". "Early access available for selected integrations" and "Built for open, verifiable AI systems" were removed. |

## 3. Unsupported claims and corrections

| Where | Before | After |
|---|---|---|
| `<title>` | "ORYNTH - The AI Identity Standard" | "Orynth: identity and observability for autonomous AI agents" (+ meta description) |
| Hero | THE AI IDENTITY STANDARD / "Soon every AI will need identity. Orynth is where that identity begins." | Candidate headline + "infrastructure for identifying, understanding and investigating autonomous AI agents…" |
| ParallaxCards | "Secure, decentralized, and built for the next generation…" | "Identity, runtime evidence and plain explanations for the autonomous agents you already run." |
| About | "establish a global standard … verified origin, purpose, and authority"; "interoperate, collaborate, and transact … synthetic intelligent economies" | Evidence-based questions; "says plainly where the evidence stops" |
| Marquee | RECOGNIZED, VERIFIED, CREDIBLE, INTEROPERABLE, TRUSTED | IDENTIFY, OBSERVE, EXPLAIN, INVESTIGATE |
| IdentityGap | "Mistakes cannot be traced. Abuse cannot be prevented." | "mistakes are hard to trace and harder to explain" |
| TheShift | "Systems must verify identity and authorization before anything runs." | "Orynth is detection-first … It does not block or enforce runtime actions." |
| WhatIsOrynth | "Every action is bound to authority…"; "verifiable identity before interaction"; "shared trust layer" | Three capabilities with status labels |
| BenefitsGrid | "Actions are executed only within explicit authority boundaries"; "built-in safeguards"; "without custom integrations"; "cryptographically verifiable identity … checked before … execution" | Six preview-backed outcomes |
| ReliabilityControl | "ENSURES … PREDICTABLE BEHAVIOR, VERIFIED AUTHORITY, AND ENFORCED RESPONSIBILITY"; "CONSISTENT GUARANTEES"; "Deploy identity enforcement quickly"; "MINUTES NOT MONTHS"; a green "VERIFIED" indicator | "Where we are" strip; "nothing on this page is a production-readiness claim" |
| TrustEnforcement | "TRUST ENFORCEMENT LAYER"; "Unauthorized actions are blocked at runtime"; "Execution is allowed only when permissions align…"; "All identities and assertions are validated using cryptographic proofs" | "What Orynth does not claim": detection not enforcement; key possession not proof of origin; self-report labelled as such |
| CTASection | "enabling trust, authority, and safe interaction"; "Agent Identity: Verified"; "Authority Token" | Development-preview statement; illustrative "Passport · REGISTERED" and "Handoff Health · 1 unmatched" |
| FAQ | the four claims listed above | Five truthful answers, including "Does Orynth block or stop agent actions? No." |
| Footer | "trust and identity layer"; "Early access available for selected integrations."; "Built for open, verifiable AI systems." | "In development preview. Not generally available."; "Detection-first: Orynth does not block or enforce runtime actions." |

## 4. Assets

- **Approved logo: outstanding.** The founder's compact circular fingerprint mark has not been supplied. `public/2.svg` is kept as the **existing** mark (navbar, footer, favicon), with code comments in `Navbar.tsx`, `Footer.tsx` and `index.html` saying so. No substitute was created. No fingerprint imagery is used anywhere.
- `1–4.svg` / `1–4.png` are near-duplicate variants (`1.svg`/`4.svg` and `2.svg`/`3.svg` are the same size but not byte-identical). Only `2.svg` and `Transparent logo 1.png` are referenced; `1.svg`, `3.svg`, `4.svg`, `1–4.png`, `Transparent logo 2.png` and `Transparent text logo.png` are unreferenced.
- `Ultimate Crypto Solution.png` (2.3 MB) is unreferenced and appears to be legacy from an unrelated project. Recommend deleting it once the founder confirms. It was **not** deleted here.
- The Spline scene (humanoid robot, hosted on prod.spline.design) is kept as decoration. It is third-party hosted; if Spline changes or removes it, the hero shows the static fallback orb.

## 5. Accessibility, responsive and performance

Fixed:
- axe (wcag2a/aa, wcag21a/aa, best-practice) on the built preview. Before: 1 critical (unnamed button), serious colour-contrast (8–9 nodes), moderate `region`. After: **0 violations of any impact at 1440 and 390.** Note that axe cannot score gradient-clipped text; most body copy was gradient text ending at #484848–#606060 on black, so it was replaced with solid neutral greys (≥ #a3a3a3 for small text).
- Landmarks: skip link, `<main id="main">` now contains the hero, the footer is outside main, navs are labelled, and decorative layers are `aria-hidden`.
- Heading order: one `h1`; an `h2` per section; `h3` for items. Paragraphs are no longer marked up as headings.
- A global `:focus-visible` outline. Keyboard pass: every focusable element was reached with visible focus (26/26 at 1440, 21/21 at 390). The hidden mobile menu is not focusable.
- Custom cursor: the system cursor used to be hidden for every fine-pointer user. It is now hidden only while the mouse is moving; it returns on keyboard navigation and when the mouse leaves the page, and the custom cursor is off entirely for touch and reduced motion. It also no longer sits as a circle at (0,0) before the first mouse move.
- Reduced motion: `MotionConfig reducedMotion="user"`; Lenis is not started; ParallaxCards, CTA circles and hero pointer parallax are static; the Spline scene is skipped and its scene file is never requested; looping background animations stop; CSS animations, the marquee and transitions are neutralised by a media query.
- 390px: no horizontal overflow; the hero headline wraps cleanly; CTAs stack.
- Lint: the baseline `npm run lint` failed with 5 errors (`splite.tsx`, `main.tsx`); it now passes.
- Bugs fixed along the way: `splite.tsx` called `spline.pause()`, which the runtime does not have, so off-screen pausing never ran (now `stop()`/`play()`). The Lenis RAF loop was never cancelled. `useScrollAnimation` could leave a section invisible when entered while scrolling up.

Performance:
- Main JS chunk: **2,495 kB (711 kB gzip) → 451 kB (137 kB gzip)**. `@splinetool/react-spline` is now `React.lazy`-loaded (2,026 kB chunk, plus the existing 1,988 kB `physics` chunk), and only when the hero scene actually renders.
- Removed the eager scene `fetch()` in `main.tsx`, the high-priority `<link rel=preload>` of the scene, and the `unpkg.com` prefetches. The runtime is bundled, so those prefetches downloaded unused third-party code. Trade-off: on first visit the robot may appear slightly later than before. `PERFORMANCE.md` describes the old strategy and is now partly out of date.
- Not changed (recommendations): `lib/performance.ts` logs metrics with emoji to the console on every production load; the scrollbar is hidden globally (an orientation cost for some users); `ui/demo.tsx`, `card.tsx`, `spotlight.tsx` and `App.css` are unused.

Known limitations:
- At 390px, the text inside the illustrative SVG graph renders at roughly 7–9px. The HTML legend and the SVG `<title>`/`<desc>` carry the same information.
- The full-page screenshots show the fixed navbar part-way down the page and an empty ParallaxCards band. Both are artefacts of full-page capture with a fixed header and scroll-linked fade-outs, and both are present in BEFORE as well.

## 6. Where truthful product demonstrations fit

- **Passport section:** replace the illustrative card with a screenshot or recording of a real `passport-read.v1` read from the development preview, using a synthetic agent, keeping the "Illustrative" or "Development preview data" label and no customer data.
- **Observability section:** a short muted loop of Agent Graph / Handoff Health against a demo workload, with the same caveats caption. It should respect reduced motion (show a poster frame).
- **Decision Intelligence:** a real foundational explanation once it ships, keeping the five-part structure and the unknowns.
- Do not link to private development data, internal dashboards, or the AID repository.

## 7. Open questions for the founder

1. **Decision Intelligence label.** The brief says foundational DI is "in development" but allows only three labels. It is shown as **Planned** with the note "Foundational explanations, in development". Confirm, or provide the intended label.
2. **Candidate headline** "Know your agents. Understand their actions. Make informed decisions." needs approval.
3. **One-line descriptions of the six Observability views** were written conservatively from their names and the Blast Radius definition. Please check them against the product.
4. Approved compact mark: supply the asset to replace `2.svg`.
5. Confirm deletion of `Ultimate Crypto Solution.png` and the unreferenced logo variants.
6. Contact channel, docs, privacy policy and terms: all are shown as "Coming soon" until they exist.

## 8. Local preview

```bash
cd frontend
npm ci
npm run lint
npm run build && npm run preview   # http://localhost:4173
# or: npm run dev                   # http://localhost:5173
```
