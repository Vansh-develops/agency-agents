# VardhmanAgro Industries — B2B Website

A complete, dependency-free static website for a tractor parts manufacturer based in
Meerut, Uttar Pradesh, India. The site is designed around one goal: **converting B2B
visitors (OEMs, importers, distributors, aftermarket brands) into quote requests.**

## Pages

| File | Purpose |
|---|---|
| `index.html` | Homepage — hero, trust badges, stats, product categories, process, certifications, testimonials, CTA |
| `products.html` | Full catalogue with spec tables (material, process, MOQ) per category |
| `capabilities.html` | Manufacturing infrastructure, quality system, plant capacity summary |
| `about.html` | Company story, milestones, values, leadership, export markets |
| `contact.html` | RFQ form, direct sales contacts, Google Map embed, buyer FAQs |

## B2B conversion features

- **Request a Quote** CTAs on every page (header button, mid-page CTA bands, footer)
- Detailed **RFQ form** capturing business type, product category, quantity and country
- **Floating WhatsApp button** (the dominant B2B channel for Indian manufacturers)
- **MOQ, payment terms, lead times and private-label FAQs** answered up front
- **Spec tables** (material / process / MOQ) that speak procurement language
- SEO: per-page titles & meta descriptions, canonical URLs, `Organization` JSON-LD with Meerut address
- Fully responsive, no build step, no frameworks — host anywhere (Netlify, GitHub Pages, cPanel)

## Before go-live: replace the placeholders

All placeholder values are intentionally fake and must be replaced with the client's real details:

1. **Company name** — search & replace `VardhmanAgro` / `VardhmanAgro Industries`
2. **Phone** — search & replace `+91 98765 43210`, `+919876543210` (tel: links and WhatsApp `wa.me` links)
3. **Email** — search & replace `sales@vardhmanagro.example.com`
4. **Address** — search & replace `Plot 14, Partapur Industrial Area` and the postal code `250103`
5. **Domain** — search & replace `www.vardhmanagro.example.com` in canonical/OG tags and JSON-LD
6. **Map** — update the `<iframe>` `src` in `contact.html` with the exact plant location
7. **Stats, certifications, capacities, year founded, testimonials** — verify every claim with
   the client (ISO certificate number, export countries, tonnage, machine counts). Do not ship
   unverified claims.
8. **RFQ form backend** — `js/main.js` currently opens the visitor's email client (`mailto:`)
   as a zero-infrastructure fallback. For production, point the form at a real backend
   (Formspree, Web3Forms, Getform, or the client's CRM endpoint) so leads are never lost.
9. **Photos** — the category/feature visuals use SVG placeholders. Replace `.product-visual`
   and `.feature-media` blocks with real plant and product photography for maximum trust.

## Local preview

No build needed:

```bash
cd tractor-parts-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
tractor-parts-website/
├── index.html
├── products.html
├── capabilities.html
├── about.html
├── contact.html
├── css/style.css      # single stylesheet, CSS custom properties for easy re-theming
└── js/main.js         # mobile nav, active-link highlight, RFQ form validation
```

To re-brand colours, edit the custom properties at the top of `css/style.css`
(`--green-*` for the primary palette, `--amber-*` for the accent).
