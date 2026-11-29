# VELORA — Product Quality First Charter

**Decision date:** 29 November 2026  
**Status:** Founder-approved, binding product and engineering rule  
**Applies to:** Product strategy, UX, engineering, content, growth, SEO, AI, partnerships and every future VELORA release

---

## 1. The non-negotiable principle

> **We will not make VELORA bigger by increasing the number of features. Every feature must solve a real visitor problem.**

The current product is the foundation to strengthen. The next phase is not a feature race, department expansion or public-page expansion. It is to make what already exists genuinely useful, reliable, trusted, accessible, fast, private and world-class premium.

The long-term eight-department ecosystem vision remains intact. It is a strategic destination—not an instruction to build eight departments now, nor a backlog of automatic feature additions.

## 2. What work is prioritised now

Prefer improvements to existing public experiences and infrastructure:

- Fix broken journeys, bugs, misleading states and incomplete interactions.
- Improve task completion, usefulness and clarity in existing Planner, Travel, Style, Journal, Compass and other already-published flows.
- Improve source accuracy, freshness, provenance and transparent assumptions.
- Improve mobile usability, accessibility, low-bandwidth performance, speed and reliability.
- Strengthen privacy, consent, data minimisation, security and safe local storage/export/delete behaviour.
- Improve visual consistency, editorial quality, typography, navigation clarity and premium execution without expanding scope.
- Improve QA, monitoring, documentation, search foundations and operational readiness.
- Remove or simplify anything that adds friction without visitor value.

A refactor, correction or reliability improvement is not a feature expansion when it strengthens an existing visitor job and does not create a new public capability.

## 3. New-feature gate — exception, not default

A new capability is **NO-GO** unless every applicable gate is answered with evidence:

1. **Real problem:** Name the visitor segment, situation and specific problem. “It would be nice” is not enough.
2. **Evidence:** Support the problem with credible research, task observation, user/provider interviews, support signals or other relevant behavioural evidence. Clearly label assumptions.
3. **Existing-solution gap:** Show why the current VELORA journey cannot solve it with a smaller improvement. Avoid duplicate tools and parallel workflows.
4. **Outcome:** Define the visitor task that becomes easier, safer, clearer, faster or more successful.
5. **Measurement:** Define a baseline, success measure, sample/observation method and a stop criterion before building.
6. **Trust and data:** Identify authoritative sources, freshness/update ownership, privacy, consent, security, accessibility, safety and legal constraints.
7. **Economics and operations:** Estimate build, hosting, API, support, maintenance and provider/partner dependencies. No paid commitment without founder approval.
8. **Smallest test:** Start with the least costly prototype or improvement inside an existing journey. Do not create a public navigation item just to test an unproven concept.
9. **Release gate:** Test on relevant browsers/devices, verify the live deployment, document limitations and prepare rollback.
10. **Founder decision:** Obtain explicit approval before a new public capability, new data collection, account feature, paid integration, partnership claim or material scope expansion.

If a gate fails, do not build the feature. Continue research or improve the existing workflow.

## 4. What does not justify a feature

Do not add a feature merely because:
- a competitor has it;
- it is trending or easy to generate with AI;
- a mock-up looks premium;
- it increases the site map, menu length or number of screens;
- it creates a “coming soon” impression;
- it might help a grant, award or pitch look impressive;
- it increases pageviews, clicks or vanity metrics without improving a visitor outcome;
- the code can be written quickly but cannot be sourced, maintained or supported.

No fake AI claims, simulated live data, invented provider verification, placeholder booking/payment flows or unvalidated impact claims.

## 5. India Edit / India-to-India decision

The India-domestic travel opportunity remains important research, but **it is not a public product at this stage**.

Until a validated pilot and a separate founder release decision:
- Do not show an India-to-India / India Edit option on the homepage, navigation, Travel hub or public promotional surfaces.
- Do not create or publish a dedicated India Edit landing page or `/travel/india/` route.
- Do not add it to the sitemap, structured data, cross-links or campaign navigation.
- Do not publish thin placeholder pages or imply domestic route/provider data is live.
- Continue internal traveller and small-provider discovery, official-source checks, route/cost/accessibility research and pilot design.
- Measure whether a future pilot improves traveller decisions and creates useful qualified access for local providers; do not equate impressions or clicks with local income.

If the evidence eventually supports a public pilot, first determine whether it should be a capability within existing Travel rather than a new top-level department. The pilot itself must be small, sourced, maintainable and measurable.

## 6. Release and review discipline

For every change, record:
- the user problem or quality issue addressed;
- what changed and what deliberately did not change;
- tests performed and environments/devices covered;
- live verification result;
- known limitations and rollback path;
- measurable outcome to inspect after release.

Do not call browser emulation physical-device acceptance. Separate pre-merge testing on the PR's own built preview from post-deployment QA against the actual production host. Never test a route on production before that route has been deployed and then misclassify the old production page as a code defect.

## 7. How to prioritise the next task

Choose the task with the greatest expected improvement to an existing visitor outcome, adjusted for confidence, risk, cost and ability to verify. A reliability/privacy/accuracy correction can outrank a visually exciting feature. When no useful implementation is justified, research, test, measure or simplify instead of adding scope.

**The governing question is not “What can we add next?” It is “What existing visitor problem can we solve better, and how will we prove that we did?”**
