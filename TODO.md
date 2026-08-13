# TODO — Relay Platform Improvements

## vibeCodes Monetization (vibecodes.space)

### Domain Reselling
- [ ] Pick registrar: **Dynadot** (client already written in `src/lib/dynadot.ts`, never run)
      vs. Namecheap Reseller. Dynadot recommended — code exists, wholesale ~$8–10/yr, sell $14–20/yr.
- [ ] Set `DYNADOT_API_KEY` in Vercel env vars; leave `DYNADOT_ENV` unset to default to sandbox first.
- [ ] Wire domain search + availability check UI in the dashboard
- [ ] Build checkout flow: domain search → Stripe → Dynadot register API → Vercel auto-attach + TLS
- [ ] Auto-configure DNS on purchase (A record + CNAME pointing to Vercel)

### Business Email Reselling
- [ ] Sign up for **Titan Email** reseller program (partner.titan.email) — built for domain resellers,
      partner API, ~$1/mailbox/mo wholesale, sell at $3–6/mo recurring commission
- [ ] Build email add-on UI: offer after domain purchase, choose mailbox count
- [ ] Wire Titan API: provision mailbox → auto-set MX/SPF/DKIM records on the domain
- [ ] Stripe subscription for recurring email billing

### "Build It For Me" Service (purepulse.one integration)
- vibecodes.space = DIY path. PurePulse = done-for-you path. Same customer, two price points.
- PurePulse pricing: $150 deposit + 12-month plan:
    Starter $20/mo · Growth $50/mo · Premium $75/mo · Business $100/mo
- [ ] Add "Want it built for you?" upsell card in the vibecodes builder — trigger when users
      hit friction (e.g. spend >5 min without publishing, or click away from editor)
- [ ] Add upsell to vibecodes /pricing page below the DIY tiers with PurePulse plan cards
      and a "Book a Consultation" CTA → links to purepulse.one booking flow
- [ ] Track builder abandonment → surface done-for-you offer in follow-up email
- [ ] Consider referral flow: vibecodes captures lead info → routes to PurePulse calendar



## High Priority
- [x] **vibecodes.space — DNS verified**: Network Solutions → Vercel, all three domains show
      Valid Configuration in Vercel dashboard (`*.vibecodes.space`, `vibecodes.space`, `vibe-codes-space.vercel.app`)
- [x] **vibecodes.space — 6 Supabase migrations applied, env vars set, redeployed**: editor,
      publishing, custom domains and admin are live. Env vars set: `SUPABASE_SERVICE_ROLE_KEY`,
      `VERCEL_TOKEN`, `CUSTOM_DOMAIN_CNAME_TARGET`, `CUSTOM_DOMAIN_A_RECORDS`.
- [ ] Set up `ide.relayapp.pro` custom domain in Cloudflare to serve the web IDE directly
- [ ] Consolidate archon-ios docs + archon-ide into the Relay repo (single repo strategy)
- [ ] Make File/Edit/View/Help dropdown menus fully functional (new project, undo, toggle panels, keyboard shortcuts)
- [ ] Platform selector: switch project templates when changing target (iOS → Swift files, Android → Kotlin, etc.)
- [ ] IDE: real code generation from AI (currently mock responses only)
- [ ] IDE: export as ZIP actually packages the correct platform structure

## Medium Priority
- [ ] Add `_headers` file to Relay repo for Cloudflare Pages security headers (CSP, HSTS, X-Frame-Options)
- [x] Chat widget: connect to real AI backend instead of hardcoded responses
      (Shaggoth at ai.relayapp.pro; canned answers remain only as the
      offline fallback)
- [x] Chat widget: persist conversation history across page navigations
- [ ] Chat widget: port `assets/chat-widget.{js,css}` to the archon-ios repo
      so docs.relayapp.pro gets the same bubble
- [ ] PWA: add install prompt banner on relayapp.pro
- [ ] PWA: offline fallback page for relayapp.pro
- [ ] Sitemap: add relayapp.pro/ide.html once ide.relayapp.pro is set up
- [ ] Fix relayapp.pro docs links — some use `/docs/` path which needs Cloudflare redirect rules

## Low Priority
- [ ] IDE: syntax highlighting in the code editor (currently plain textarea)
- [ ] IDE: terminal commands for each platform (xcodebuild, gradle, npm, etc.)
- [ ] IDE: git integration (init, commit, status, diff)
- [ ] Learning center: track progress across sessions (currently localStorage only)
- [ ] Add analytics (privacy-respecting, e.g. Plausible or Umami)
- [ ] Relay Android app: connect to real SSH backend (Phase 2+)
- [ ] Relay Studio (macOS): begin Phase 10 foundation

## Repo Consolidation Plan
- [ ] Move `archon-ios/docs/` → `Relay/web/docs/`
- [ ] Move `archon-ide/` → `Relay/web/ide-app/` (or keep as separate deployment)
- [ ] Configure Cloudflare Pages to serve from `web/` directory
- [ ] Update all internal links to use relayapp.pro subdomains
- [ ] Archive or redirect old repos to Relay
