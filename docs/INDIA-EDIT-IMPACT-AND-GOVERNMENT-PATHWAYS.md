# VELORA India Edit — Public Impact & Government Pathways

**Research date:** 29 November 2026  
**Status:** Internal research only; public product/route not approved. Not a public promise, government partnership, application, award or approval  
**Parent product:** VELORA — Romance, Connection & Lifestyle Ecosystem  
**Product area:** Travel & Destinations → The VELORA India Edit  
**Related strategy:** [India-to-India Experience Strategy](INDIA-TO-INDIA-EXPERIENCE-STRATEGY.md)

---

## 1. Executive decision

**Founder decision (29 November 2026):** India Edit remains completely off the visitor-facing website for now. Do not add a homepage card, navigation option, public landing page, `/travel/india/` route, sitemap entry or promotional placeholder. Continue the research privately; a public pilot requires documented traveller/provider validation, reliable sourced information, mobile/privacy acceptance and a separate explicit founder release decision. This decision also follows the VELORA Product Quality First Charter: no new feature or page without evidence of a real visitor problem and measurable value.


VELORA can plausibly build a technology-enabled domestic travel product with real public value, but the innovation must be more than an AI chatbot, a destination list or a generic itinerary generator.

The strongest working proposition is:

> **A trusted India travel-decision and local-experience layer that helps people plan feasible domestic journeys while making tourism-ready local businesses and lesser-known destinations easier to discover.**

This is a product hypothesis to validate—not a claim that VELORA has solved these problems, partnered with government, joined the National Digital Tourism Stack, or produced measurable local economic impact.

The immediate opportunity is to prove one small, evidence-backed pilot in Madhya Pradesh, then expand only when users, providers, source quality and measurable outcomes justify it. Do not begin with a nationwide content build.

## 2. The real problems to test

The following are hypotheses to test through traveller and supplier interviews, not universal claims:

1. **Fragmented planning:** Travellers may need several sites and informal sources to understand transport, last-mile transfers, stays, activities, seasonality and total cost for one domestic trip.
2. **Unclear feasibility:** A visually attractive destination guide may omit the practical details that decide whether a trip works—origin city, travel time, transfer gaps, local mobility, trip duration, closures and accessibility.
3. **Weak local discoverability:** Small homestays, local guides, activity operators, artisans and food experiences may have limited digital presentation or may be difficult to assess remotely.
4. **Unreliable price expectations:** Generic “starting at” prices can hide date, room, group, transport and season assumptions.
5. **Demand concentration:** Lesser-known places should only be promoted when they are genuinely tourism-ready and can receive more visitors sustainably. Sending visitors to fragile or under-equipped places can create harm rather than impact.
6. **Trust gaps:** Users need to know which information comes from an official authority, a provider, an attributed public review or VELORA's own estimate—and when it was last checked.

A discovery study must establish which problems are most frequent, most costly and realistically solvable by VELORA.

## 3. Proposed innovation: the VELORA India Trip Trust & Local Access Layer

The proposed system has five connected parts.

### A. Evidence and freshness ledger

For every material travel fact, record:
- the source and its type (official authority, transport operator, accommodation/activity provider, or public review platform);
- what the source actually confirms;
- date checked and next review trigger;
- whether it is a fixed fact, variable estimate, user-submitted detail or editorial interpretation;
- a confidence label and a route to the original source.

AI must not invent schedules, fares, operating hours, permits, safety status, provider credentials or review ratings. Unsupported facts should be omitted or explicitly labelled as unknown.

### B. Journey feasibility and cost engine

Move beyond “places to visit”. Help a traveller test whether a journey is practical from a named origin city:
- transfer sequence and last-mile gaps;
- realistic journey duration only where a provider or official source supports it;
- trip length and rest time;
- stay-style comparisons without fabricated availability;
- transparent budget ranges separated into transport, local mobility, stay, food, activities, entry fees, shopping and contingency;
- visible assumptions, exclusions, source date and uncertainty.

The calculation layer should be deterministic and testable. A language model may explain choices, but must not be the source of arithmetic or live operational facts.

### C. Local experience and provider access

Create structured profiles for local experiences and small tourism businesses, with a documented evidence workflow. Distinguish:
- identity checked by VELORA using stated evidence;
- credentials verified by a competent authority or official network;
- provider-submitted information not independently verified;
- external booking/payment handled by a third party.

Never label a business “government verified” merely because it appears on VELORA. Do not take bookings, payments or complaints on a provider's behalf unless the relevant capability, agreement and support process actually exist.

### D. AI planning assistant with guardrails

AI can:
- understand trip intent and constraints in ordinary language;
- compare sourced alternatives and explain trade-offs;
- create editable 2-, 3- or 5-day outlines;
- surface missing information and ask only necessary questions;
- explain local craft, food, etiquette and context with sources;
- produce a checklist and budget assumptions.

AI must:
- retrieve from a controlled, source-labelled information set;
- abstain when evidence is missing or stale;
- separate verified facts from recommendations and estimates;
- avoid fabricated reviews, first-hand claims, prices and availability;
- preserve safety and accessibility caveats;
- avoid storing personal trip plans on the server in this phase.

A generic chatbot wrapper is not sufficient differentiation. The defensible work is the structured evidence, feasibility logic, provider trust workflow, update operations and demonstrated outcomes.

### E. Responsible discovery and inclusion

Offer lesser-known alternatives only when there is evidence of access, transport, accommodation, local readiness and sustainable visitor capacity. Add useful filters for trip style, travel time, budget, accessibility and season only when the underlying data is known. Do not publish unsupported “safe”, “accessible”, “uncrowded” or “eco-friendly” labels.

## 4. Fit with National Digital Tourism Stack and Dekho Apna Desh 2.0

On 27 September 2026, the Ministry of Tourism announced the National Digital Tourism Stack (NDTS) and National Mission for Alternative Destinations under Dekho Apna Desh 2.0. The official announcement describes shared digital infrastructure for supplier identity/credentials, search and discovery, payments, ratings and grievance redressal, with phased implementation and a pilot planned for January 2027. The mission aims to promote tourism-ready lesser-known destinations as alternatives or complements to high-footfall places, subject to distinct appeal, infrastructure, accommodation and sustainable visitor capacity.

**VELORA's intended role should complement—not duplicate—the public infrastructure:**
- an editorial and experience-design layer for travellers;
- a transparent decision and itinerary workflow;
- a careful bridge to legitimate local providers;
- better explanations of route, cost, season and suitability;
- a future integration candidate only if NDTS publishes an onboarding path, technical requirements, terms and permissions that VELORA can meet.

As of this research date, no public developer API specification, partner onboarding process or VELORA integration approval has been verified. Do not advertise “NDTS integrated”, “government verified”, “official partner” or any equivalent claim.

Official announcement: https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=48&relid=295359

## 5. Pilot proposal and validation gates

### Proposed first geography

Start by evaluating one compact Madhya Pradesh micro-region. Bundelkhand may be a candidate because it offers a way to study heritage, nature and local-experience planning within one state context, but it is **not yet the approved pilot**. The final geography must be selected from source quality, real transport options, local provider readiness, tourism capacity and user demand—not familiarity or visual appeal.

### Discovery before publication

Suggested internal research sample (not a government scheme requirement):
- interview 20–30 Indian domestic travellers across different trip purposes and budgets;
- interview 10–15 small local tourism providers or community-linked businesses;
- conduct task-based usability sessions using an early prototype;
- record evidence gaps, failed assumptions, route confusion, budget surprises and accessibility requests;
- obtain permission before recording or quoting participants.

### Pilot release

Select only 3–5 route or experience clusters after the discovery gate. Each public page must have a named editorial owner, authoritative source links, checked date, realistic trip assumptions, clear exclusions, provider disclosure and a correction path.

A route should not launch if key transport, stay, safety, access or operating information cannot be responsibly sourced.

### Proposed measurement

| Impact area | Measure | How to avoid overstating it |
|---|---|---|
| Traveller usefulness | Task completion, time needed to make a plan, decision confidence before/after | Use observed test results and state sample size |
| Journey reliability | Number/share of material facts with current sources; stale or corrected facts; reported itinerary failures | Record source date and correction history |
| Local business discovery | Providers with documented evidence; qualified outbound enquiries; provider-confirmed bookings where available | Do not count impressions or clicks as income |
| Local economic value | Provider-reported attributable revenue or paid work, with consent and a clear method | Separate reported revenue from independently audited impact |
| Responsible destination discovery | Visits/referrals to tourism-ready alternatives and whether official capacity/season guidance was respected | Do not claim demand redistribution from page views |
| Inclusion | Completion and usefulness across language, device, accessibility and budget segments | Publish known gaps; do not infer accessibility |
| Trust and safety | Complaints, corrections, misleading information incidents, privacy requests and resolution time | Report incidents honestly, including failures |

A small controlled pilot should first demonstrate that travellers can make better-informed plans and local providers receive useful qualified discovery. Only then should VELORA claim wider economic or destination-management impact.

## 6. Privacy and technical boundaries

- Keep personal trip plans, saved itineraries, budget drafts and checklists browser-local in the current phase.
- Do not add visitor profiles, trip history, precise-location trails or booking records to D1.
- D1's initial approved purpose remains a curated product catalogue and narrowly scoped API rate-limit data.
- Aggregate analytics must be purpose-limited, privacy-reviewed and configured with appropriate notice/consent.
- Provider business details should be collected only with a clear purpose and permission/evidence to publish them.
- Any future account, personalisation or location feature needs a separate data-minimisation, lawful-basis/consent, security, access, retention, deletion and incident-response design.

## 7. Government programmes and realistic fit (checked 29 November 2026)

These are programme pathways, not approvals or guaranteed awards. Programme rules, calls, budget availability and portal status must be rechecked before applying.

| Programme | Published support / key condition | VELORA fit and decision |
|---|---|---|
| **MP State Innovation Challenge** | MP policy and SOP provide up to ₹1 crore for selected concepts addressing four high-impact socio-economic problems. Concepts may be invited from different entity types, including startups; selection follows departmental review and committee evaluation. SOP describes milestone tranches of 20%, 30%, 30% and 20%. | **Strongest public-impact route to monitor.** A well-evidenced local tourism access / local livelihood problem may fit if it becomes a published departmental problem statement or eligible call. The portal service entry shows last updated 31 Jan 2025; no current open call/deadline was verified on 29 Nov 2026. |
| **MP Startup Seed Fund Assistance** | Up to ₹30 lakh grant through empanelled incubators. SOP says the startup must be within two years of DPIIT recognition at application; have a product/service with market fit, viable commercialisation and scale potential; not have received more than ₹10 lakh of other government grant support for a similar purpose; and can receive this seed support only once. Disbursement is milestone-based. | **Potentially relevant after entity and prototype readiness.** Confirm Madhya Pradesh registration/operating requirements, DPIIT recognition date, empanelled incubator route, current application window and all declarations. |
| **MP Product/Prototype Assistance** | Up to ₹15 lakh reimbursement for eligible expenditure through State/Central Government-owned or funded institutions, colleges, universities or research organisations. The MP SOP's Form 7 asks for TRL 7+ and audited product revenue run-rate of at least ₹10,000 per month, plus institutional acknowledgement and invoices/receipts. | **Not an immediate early-stage route.** Consider only after a mature product, revenue evidence and eligible institutional support exist. |
| **MP Entrepreneur-in-Residence assistance** | ₹10,000 per month for up to 12 months, within two years of DPIIT recognition, subject to scheme conditions. | Check eligibility and current availability only after DPIIT recognition; not a substitute for a validated product or salary guarantee. |
| **NIDHI-PRAYAS 2.0 (DST, March 2026 guidelines)** | Up to ₹20 lakh through a PRAYAS Centre or ₹40 lakh through an Advance PRAYAS Centre; requires a tangible physical product grounded in science/technology, IP ownership/licence and a prototype within 15 months. | **Not suitable for the current VELORA website/AI itinerary concept.** The guidelines expressly exclude pure software development, e-commerce, service solutions and app-based solutions. Do not reshape VELORA artificially to chase this grant. |
| **NIDHI Seed Support Program** | Up to ₹1 crore support to selected startups through supported incubators/TBIs; incubators announce periodic calls. | A future incubator-led route to examine only if the product and startup fit a current incubator call. It is not a direct automatic grant. |
| **Startup India Seed Fund Scheme** | Official FAQ describes up to ₹20 lakh grant for PoC/prototype/product trials and up to ₹50 lakh investment for market entry/commercialisation through eligible incubators. DPIIT recognition and incorporation within two years are stated requirements. | Conditional only: confirm the scheme's active intake, incubator availability and current funding before spending application effort. |
| **National Startup Awards 6.0** | Travel, Tourism & Hospitality is a category; sector category winner prize is ₹25 lakh. PIB states the application window was 27 Oct–20 Nov 2026. | **Closed as of 29 Nov 2026.** Do not plan a late submission. Prepare for a future edition only after stronger product and impact evidence. |

### Official programme references

- MP policy and scheme portal: https://startup.mp.gov.in/policyandscheme
- MP Startup Policy & Implementation Scheme 2025 Gazette: https://startup.mp.gov.in/uploads/media/Gazette_Startup_Policy_2025.pdf
- MP Startup Policy 2025 SOP, dated 24 June 2025: https://startup.mp.gov.in/uploads/media/SOP_-_Copy.pdf
- MP State Innovation Challenge service entry: https://startup.mp.gov.in/services/view/RGJKRENJdUgvWUFxbU1udFJnMXNtZz09
- NIDHI-PRAYAS 2.0 official guidelines (March 2026): https://cdnbbsr.s3waas.gov.in/s312b1e42dc0746f22cf361267de07073f/uploads/2026/05/20260520803129779.pdf
- NIDHI Seed Support Program: https://nidhi.dst.gov.in/nidhissp/
- Startup India Seed Fund FAQ: https://seedfund.startupindia.gov.in/faq
- National Startup Awards 6.0: https://www.startupindia.gov.in/content/sih/en/nsa2026.html
- PIB National Startup Awards 6.0 application dates: https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2329132&lang=1&reg=3

## 8. Readiness checklist before any grant or award application

1. Confirm the legal applicant entity, incorporation/registration date, ownership, Indian status and relevant Madhya Pradesh registration requirements.
2. Confirm whether DPIIT recognition already exists and its recognition date; never imply recognition unless the certificate is real.
3. Check prior grants, loans, investments, prize money and declarations against the chosen scheme's exact rules.
4. Select a current call whose problem statement genuinely matches the product; do not reverse-engineer a false impact story.
5. Build a demonstrable prototype with working evidence, not only mockups, screens or an AI-generated pitch.
6. Complete user interviews, provider permissions, field validation and measurable pilot outcomes.
7. Prepare a milestone-based budget tied to eligible costs, invoices, co-funding and reporting.
8. Secure required incubator, institutional or department introductions/agreements.
9. Separate public funding claims from independent company revenue; disclose affiliates and sponsorships.
10. Use legal/accounting/incubator review for entity, tax, IP, employment and grant-compliance questions.

**No award, subsidy or government partnership should be stated on the VELORA website until formally awarded or contracted and verified.**

## 9. What should and should not appear on the public website

The full research, competitor comparison, grants analysis and internal validation plan belong in project documentation—not copied verbatim onto a visitor landing page.

Only after the research gates and separate founder release approval, a future public product could express the useful outcome:
- “Explore India” as a clear domestic travel path;
- a small number of genuinely researched trip/experience clusters;
- transparent origins, journey assumptions, budgets, freshness and source links;
- useful local experiences/providers with accurate verification labels;
- tools that demonstrably work on mobile and low-bandwidth connections.

As checked on 29 November 2026, the current Home and Travel pages expose the four main lifestyle entry points and the two current travel directions (international inbound to India and India outbound). The India-domestic journey is not implemented in the public navigation, travel hub or sitemap. This is intentional and founder-approved: the India-to-India strategy is internal research only, not a public option, route or live visitor feature.

Do not publish a thin “India Edit” placeholder or copy this memo to the website. First validate traveller and provider problems, source reliability, local readiness and a measurable pilot outcome. Complete all visitor-journey/privacy/device QA and obtain separate founder approval before any public implementation is proposed. Until then, keep every India Edit asset internal.

## 10. Immediate execution sequence

1. Keep the GSC owner verification and real Android/desktop journey QA as foundation gates.
2. Confirm founder-side legal entity/DPIIT status before deciding the funding route.
3. Build a problem-evidence pack: traveller interviews, provider interviews, official sources, competitor workflow comparison and a prioritised problem statement.
4. Select one MP pilot micro-region only after route, supplier and capacity evidence.
5. Prototype the evidence ledger + feasibility/budget workflow; run task-based tests.
6. Record measurable traveller and local-provider outcomes with privacy-safe methods.
7. Monitor the MP State Innovation Challenge call and relevant empanelled-incubator openings. Recheck programme pages and guidelines immediately before any application.

This plan is meant to make VELORA eligible by doing useful work, not to make the product look grant-ready before it is real.
