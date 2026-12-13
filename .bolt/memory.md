# Project memory

## Product intent & audience

- Vidhata Finance: a DSA-style loan consultancy/assistance website (not a lender) connecting borrowers with banks/NBFCs.
- Audience: individuals and businesses in India exploring home, property, business, mortgage, personal, balance transfer, top-up, and commercial property loans.
- Goal: lead generation via enquiry form, WhatsApp, click-to-call/email; position as an established professional brand.
- Tagline: "VIDHATA FINANCE – GUIDING TODAY, SECURING TOMORROWS."

## Brand personality & voice

- Trustworthy, professional, transparent, customer-focused; premium corporate tone, not software-dashboard-like.
- Content emphasizes guidance, documentation help, lender coordination, transparent communication.
- Strict honesty rules: no fabricated testimonials, ratings, partnerships, interest rates, or approval guarantees; rate/fee claims deferred to lenders' current terms.

## Visual design & UX direction

- Palette: navy `#142D59` primary, golden `#E5AD19` accent; Poppins typography.
- Sticky header with golden "Apply Now" CTA; floating WhatsApp/call/email buttons; scroll-reveal animations.
- Process timeline: horizontal on desktop, vertical on mobile. FAQ accordion. Testimonials use placeholders until real reviews exist.
- Partner logos in a grid — placeholder assets only until verified logos provided; all assets replaceable.
- Responsive, fast-loading, SEO-optimized (unique titles, meta, OG tags, sitemap, robots, alt text, structured data).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; no extra UI/icon packages; `@/` path alias (per `.bolt/prompt` global instructions).
- Routing via dynamic product detail pages (`/loan-products/:slug`) — 8 products with hero, features, benefits, eligibility, documents, process, FAQs, enquiry CTA.
- Enquiries stored in a secure Supabase table with consent notice and success/error states; no fake success if email integration unconfigured; email notification pending.
- EMI calculator: reducing-balance formula, sliders, chart, labeled as indicative estimates; no page refresh.
- Deliberately excluded: logins, CRM, dashboards, tracking, ERP, complex DB — site must stay simple.
- All contact details (phone, email, address, WhatsApp, socials, logo) centralized in one config file with placeholders; canonical/site URL now also sourced from this config so SEO tags update in one place.
- Legal pages present: Privacy Policy, Terms, Disclaimer.
- Hosting: dual-platform setup — `netlify.toml` (SPA rewrites + long-term asset caching) and a Vercel config with equivalent build settings, SPA fallback routing, and asset caching, so dynamic loan pages resolve on either host. Deploy via Bolt Publish flow or direct import; attach custom domains through the host's dashboard (DNS), not automatically on publish.

## Open questions & assumptions

- Real logo, phone, email, address, WhatsApp number, social links, and final domain not yet supplied — awaiting client details.
- Verified banking partner logos pending; placeholders in use.
- Email notification on new enquiries not yet configured (enquiries currently DB-stored).
- Real customer testimonials pending; placeholders shown.
- Assumption: Supabase retained only for enquiry storage; site now deployable to both Netlify and Vercel (earlier single-host assumptions superseded).
- SEO structured data usage — exact schema types still to be finalized.