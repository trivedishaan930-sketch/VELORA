# VELORA Compass — Product Brief & Validation Plan

**Status:** Implemented in the feature branch; release is gated by repository, Chromium and production checks  
**Product role:** Personalisation layer inside VELORA, not a ninth department  
**Public route:** /compass/  
**Decision date:** 29 November 2026

## 1. Why this exists

VELORA's approved Moment-to-Memory journey is:

**Discover → Personalise → Design → Prepare → Act → Remember**

The current public journey already lets people start an experience, enter a destination and occasion, create an illustrative outline, estimate a budget with their own figures, and use relevant preparation checklists. What it does not yet do well is help a new visitor understand which kind of VELORA experience is likely to suit their preferences before they begin planning.

The Compass addresses that gap. It is a guided way to turn six simple preference choices into a personal Experience Blueprint and a clear next step across the existing Experiences, Travel, Style and Journal areas.

This is a product hypothesis, not evidence that users already want this exact interface. Its value must be tested with real visitors.

## 2. User job

**When I am not sure what kind of experience I want, help me understand what makes time feel worthwhile to me today and show me a relevant place to begin.**

The Compass asks about:
1. Current intention: connection, calm, discovery, culture, celebration or a gentle first step.
2. Preferred settings: choose up to two.
3. Preferred company: independent time, one other person, a small circle or a wider group.
4. Preferred pace: unhurried, balanced or active.
5. Planning rhythm: open, light framework or clear plan.
6. Practical priorities: optionally choose up to two.

The result is framed as a current preference direction, not a permanent identity. The profile names (for example, The Quiet Curator or The Curious Explorer) are editorial shorthand for the choices made in that session.

## 3. Personalisation logic

The current matching engine is deterministic and transparent:
- The selected intention sets the primary direction.
- Selected settings describe the environment.
- Company, pace and planning rhythm shape the output.
- Practical priorities alter the first-step guidance.
- The result gives one suggested first move and links to the next relevant VELORA areas.

The current version does **not** call an external AI model, search engine, travel API or server function. It does not provide a psychological assessment, mental-health assessment, personality diagnosis or scientifically validated personality score. It must never be marketed as a live AI Concierge.

A later AI-assisted implementation would require a real model/backend, source and evaluation design, cost controls, privacy review and an explicit capability change. Do not silently convert the current local rules into an AI claim.

## 4. Privacy and technical boundaries

- No account or login is required.
- No free-text field is collected.
- Choices are processed in the browser and are not sent to a VELORA application server.
- Nothing is stored until the visitor explicitly chooses **Save my blueprint on this device**.
- The saved copy uses one versioned localStorage key: velora.compass.blueprint.v1.
- The visitor can delete the saved copy from the Compass page.
- Export creates a plain-text file on the visitor's device.
- No personal trip plan, passport data, payment data or sensitive health/relationship detail is required.
- Browser storage is scoped to the origin and device. It does not automatically transfer to a new domain, device or future Cloudflare Pages project. The user-controlled export is the available copy-out path in this version.

The Privacy page must be updated whenever these behaviours change. Any future server storage, accounts, analytics, model inference or cross-device sync requires a separate consent, security, retention and legal review.

## 5. Experience and interface rules

- Maintain the VELORA editorial language: midnight navy, warm ivory, restrained champagne accents, Playfair Display and DM Sans.
- Mobile-first, with large touch-friendly choice cards, visible selected states, clear focus, reduced-motion support and no horizontal overflow.
- Six questions should feel calm and finishable, not like a long survey.
- Explain why answers are requested and what happens to them before the user starts.
- Keep the result actionable: preferred setting, company, pace, planning rhythm, one first move and four honest next links.
- Never use urgency, diagnostic language, fixed labels or fabricated claims about what the visitor "really is".

## 6. Release acceptance

The implementation is not complete until:
- The page has a canonical URL and valid metadata.
- The route is in the sitemap and normal navigation.
- The route, CSS and JavaScript are published by the Cloudflare build.
- The service worker includes the route and required assets, while continuing to bypass API/private responses.
- Repository checks cover route metadata, assets, local save/delete and capability wording.
- Desktop and mobile Chromium checks cover layout, interactions, local-only behaviour, save, reload, export and delete.
- Cloudflare deployment smoke checks verify the live route and assets.

Physical Android Chrome and founder-device PWA acceptance remain separate from emulated Chromium tests.

## 7. Real-user validation plan

**Suggested first round (proposal, not completed evidence):**
- Test with 8–12 people across solo, couple, friends and family planning contexts.
- Give them the task: "Use VELORA to find an experience direction that feels right for your next free day or short break."
- Observe whether they understand all six questions without coaching.
- Ask them to explain the result in their own words.
- Ask whether the first move and next links are useful or generic.
- Test save, export and delete without intervention.
- Ask whether the privacy explanation is clear and whether they mistakenly think this is a personality or AI test.

**Record only aggregate research notes with consent.** Do not collect or retain participants' actual answers unless a separate study consent and retention plan is agreed.

Suggested measures:
- Completion rate in moderated sessions.
- Time to complete.
- Percentage who can explain what the result means.
- Usefulness rating for the first move.
- Successful next-step selection.
- Successful save/export/delete.
- Misunderstanding rate for "personality test" or "AI-powered" claims.

No user research or positive impact result is claimed yet. Do not add analytics merely to manufacture these numbers. Consider privacy-conscious event measurement only after an appropriate policy review and founder approval.

## 8. What this does not solve

The Compass does not:
- discover or verify destinations, routes, accommodation, reviews, prices or local providers;
- create a live itinerary or reservation;
- replace the domestic India research and pilot-validation work;
- enable public social matching, profiles, messaging or user-generated content;
- constitute a government innovation partnership, official tourism integration, grant result or impact claim.

The India Edit remains an internal, evidence-led product hypothesis. It must not be represented as a launched public domestic-travel capability.

## 9. Next product decisions

1. Complete CI, Chromium and production acceptance for /compass/.
2. Run a small moderated usability round before extending the questionnaire or scoring.
3. Only after observed usage, decide whether to add a context handoff to the existing experience planner. Any handoff should be explicit, minimal and browser-local.
4. Keep the preference taxonomy small. Do not add sensitive demographic or psychological questions.
5. Continue the India Edit provider/traveller discovery separately; do not mix unverified travel data into Compass results.
