# PhotoPark: Website Content

Source of truth for all page copy. The build must read copy from this file's structure (mirrored into `src/content/site.ts`), never hard-code text in components.

**Placeholder rule:** anything written as `{{LIKE_THIS}}` is unknown and must be supplied by the business owner. Render it visibly as a placeholder during development (e.g. a dashed outline), and keep every placeholder in ONE place (`src/content/site.ts`) so replacing it is a one-line edit. Never invent real-looking facts (phone numbers, addresses, years, client counts, testimonials).

**To confirm with the owner (they change what we can claim):**
1. Exact press model (the photo looks like an HP Indigo digital press) and max sheet size.
2. Which services are done in-house: photo prints, photo books/albums, cards and invitations, canvas, large-format posters, gifts.
3. City, phone, WhatsApp, email, address, hours, social links.
4. Real stats, real client quotes, real turnaround times.

---

## 0. Site-wide

**Brand:** PhotoPark
**Tagline:** Where your pixels become prints.
**Short description:** PhotoPark is a professional photo and digital printing studio that turns your photographs and designs into beautifully finished physical products.

**Navigation (in order):** Home, Services, Gallery, How It Works, Our Studio, About, Contact
**Primary CTA (all pages):** Get a Quote
**Secondary CTA:** View Gallery
**Contact CTAs:** WhatsApp Us, Call Us, Email Us

**Footer**
- Blurb: Professional photo and digital printing, with colour you can trust and finishing you can feel.
- Quick links: same as navigation.
- Contact block: `{{ADDRESS}}`, `{{CITY}}`; `{{PHONE}}`; `{{EMAIL}}`; Hours: `{{HOURS}}`
- Social: `{{INSTAGRAM_URL}}`, `{{FACEBOOK_URL}}` (hide icon if empty)
- Legal line: © {current year} PhotoPark. All rights reserved.

**Contact link formats (static site, no forms)**
- WhatsApp: `https://wa.me/{{WHATSAPP_NUMBER_DIGITS_WITH_COUNTRY_CODE}}?text=Hi%20PhotoPark%2C%20I%27d%20like%20a%20quote%20for%20printing.`
- Phone: `tel:{{PHONE_E164}}`
- Email: `mailto:{{EMAIL}}?subject=Print%20quote%20request`

---

## 1. Home (`/`)

**SEO title:** PhotoPark | Professional Photo & Digital Printing in {{CITY}}
**SEO description:** Fine photo prints, albums, cards and custom printed products, produced on a professional digital press. Get a quote from PhotoPark today.

### Hero
- Eyebrow: Photo & Digital Printing Studio
- Headline: Your pixels, printed *beautifully.*
- Subtext: From a single treasured photograph to a full run of custom pieces, PhotoPark brings your digital files to life with rich colour, sharp detail, and finishing done right.
- Buttons: Get a Quote / View Gallery
- Badge row: Colour-calibrated · Professional digital press · Custom sizes and finishes

### Services marquee
Photo Prints · Photo Books & Albums · Cards & Invitations · Posters & Large Format · Canvas · Custom Products

### Services bento (6 cards)
1. **Photo Prints**: Gallery-quality prints in the sizes and papers you choose. Colour-checked before they reach you.
2. **Photo Books & Albums**: Weddings, travel, family. Stories bound in pages that last.
3. **Cards & Invitations**: Business cards, wedding and event invitations, greeting cards, with premium stocks and finishes.
4. **Posters & Large Format**: Big, bold prints for walls, events, and displays.
5. **Canvas & Wall Art**: Your favourite photographs, ready to hang.
6. **Custom Printed Products**: Stationery, gifts, and branded pieces made to your design.

### Process: "From pixels to print"
1. **Send your file**: Share your photos or designs by WhatsApp or email.
2. **We check and proof**: We review resolution and colour and confirm the details with you.
3. **We print**: Your job is produced on our professional digital press.
4. **Finished and delivered**: Trimmed, finished, and ready for pickup or delivery.

### Technology teaser
- Headline: Precision you can see.
- Body: Every PhotoPark job is produced on a professional digital press built for consistent colour, fine detail, and a wide range of papers and finishes.
- Link: Explore Our Studio

### Featured gallery
- Heading: Recent work
- Subtext: A small selection of what we've printed. `{{REPLACE_WITH_REAL_PHOTOS}}`
- Link: See the full gallery

### Stats band (show only once real numbers exist; otherwise hide the section)
- `{{YEARS}}` Years of experience
- `{{PRINTS}}` Prints produced
- `{{CLIENTS}}` Happy clients
- `{{MAX_SIZE}}` Max print size

### Testimonials (HIDE until real quotes are supplied)
Do not write fake testimonials. Structure per item: `quote`, `name`, `role/company`. The section stays hidden while the list is empty.

### Closing CTA
- Headline: Have a photo worth printing?
- Body: Tell us what you have in mind and we'll come back with options and a quote.
- Buttons: Get a Quote / WhatsApp Us

---

## 2. Services (`/services`)

**SEO title:** Printing Services | PhotoPark
**SEO description:** Photo prints, albums, invitations, posters, canvas and custom printed products from PhotoPark.

**Header:** What we print. / Whatever you've captured or created, we can put it on paper, and make it look its best.

Each service row: title, description, three features, "options" chips (sizes/materials, to be confirmed), link "Get a quote for this".

**Photo Prints**
Rich, true-to-life prints for framing, gifting, or archiving. We check colour and detail so what you see on screen is what you hold.
- Colour-checked before printing
- Choice of paper finishes
- Single prints or bulk orders
- Options: `{{SIZES}}` · Gloss · Matte · Lustre `{{CONFIRM}}`

**Photo Books & Albums**
Your wedding, trip, or family milestones, laid out and bound into a keepsake. Great for photographers delivering finished albums to clients.
- Flush, clean page layouts
- Premium covers and bindings `{{CONFIRM}}`
- Studio and photographer orders welcome
- Options: `{{ALBUM_SIZES}}` · `{{COVER_TYPES}}`

**Cards & Invitations**
Business cards, wedding and event invitations, and greeting cards printed on quality stocks, with finishes that make them feel premium.
- Short runs and large runs
- Choice of stocks and finishes `{{CONFIRM}}`
- Design help available
- Options: `{{CARD_SIZES}}` · `{{FINISHES}}`

**Posters & Large Format**
Statement prints for walls, shop fronts, events, and exhibitions. `{{CONFIRM_IN_HOUSE_OR_OUTSOURCED}}`
- Sharp detail at viewing distance
- Custom sizes
- Options: `{{MAX_SIZE}}` · `{{MATERIALS}}`

**Canvas & Wall Art**
Turn a favourite photograph into wall art with a gallery-style finish. `{{CONFIRM_IN_HOUSE_OR_OUTSOURCED}}`
- Stretched and ready to hang
- Colour-matched to your original
- Options: `{{CANVAS_SIZES}}`

**Custom Printed Products**
Stationery, gift items, and branded pieces made to your design. `{{CONFIRM_PRODUCT_LIST}}`
- One-offs or bulk
- Design assistance on request
- Options: `{{PRODUCT_LIST}}`

**Bottom CTA:** Not sure what you need? Tell us what you're planning and we'll suggest the best option.

---

## 3. Gallery (`/gallery`)

**SEO title:** Print Gallery | PhotoPark
**SEO description:** Browse examples of photo prints, albums, canvas and custom printing by PhotoPark.

**Header:** Our work. / A look at what comes off the press.
**Filter chips:** All · Photo Prints · Albums & Books · Cards & Invitations · Large Format · Canvas · Custom

**Items (placeholders until the owner provides real photos):** 16 slots. Each has `image`, `category`, `title`, optional `caption`. Use neutral placeholder images and titles like "Print sample 01". Filtering is client-side only (no backend).

**Closing line:** Want to see something specific? Ask us for samples.

---

## 4. How It Works (`/how-it-works`)

**SEO title:** How It Works | PhotoPark
**SEO description:** From sending your file to receiving your print: here's how PhotoPark works, plus a guide to preparing your files.

**Header:** Simple from start to finish. / Here's what happens after you get in touch.

**Steps**
1. **Tell us what you need**: Product, size, quantity, and when you need it.
2. **Send your files**: By WhatsApp or email. Not sure they're ready? We'll check them.
3. **Proof and approve**: We confirm the details, and a proof where it applies, before printing.
4. **Printing**: Produced on our professional digital press.
5. **Finishing**: Trimming, binding, and any special finishes.
6. **Pickup or delivery**: Ready when we agreed. `{{DELIVERY_OPTIONS}}`

**Prepare your files (guide)**
- **Formats:** JPG, PNG, TIFF, or PDF. `{{CONFIRM}}`
- **Resolution:** Aim for 300 DPI at the final print size. Larger prints can sometimes use less. Ask us.
- **Colour:** Send in sRGB or Adobe RGB if you can. We'll handle conversion for print.
- **Bleed and margins:** For designs that run to the edge, add about 3 mm of bleed and keep important text inside a safe margin. `{{CONFIRM}}`
- **Not sure?** Send what you have and we'll tell you honestly what will work.

**FAQ**
1. *What file types do you accept?* JPG, PNG, TIFF, and PDF are all fine. `{{CONFIRM}}`
2. *How long does an order take?* It depends on the product and quantity. Tell us your deadline and we'll confirm what's possible. `{{TURNAROUND}}`
3. *Do you offer design help?* Yes, on request. `{{CONFIRM}}`
4. *Can I get a sample first?* Ask us, and we'll tell you what's available. `{{CONFIRM}}`
5. *Do you deliver?* `{{DELIVERY_ANSWER}}`
6. *Is there a minimum order?* `{{MINIMUM_ORDER_ANSWER}}`
7. *How do I pay?* `{{PAYMENT_ANSWER}}`
8. *My photo is low resolution. Can you still print it?* Often yes at a smaller size. Send it over and we'll advise.

---

## 5. Our Studio (`/studio`)

**SEO title:** Our Studio & Technology | PhotoPark
**SEO description:** Inside PhotoPark: our professional digital press, colour-managed workflow, and quality checks.

**Header:** Built for print quality. / The press, the process, and the people behind every print.

**Hero statement:** Great prints start with great equipment, and with people who check the details.

**The press**
Our production runs on a professional digital press (`{{PRESS_MODEL}}`), built for consistent colour, fine detail, and a wide range of media. It lets us produce everything from a single custom piece to a full run without compromising quality.
Spec callouts (use real values only): Max sheet size `{{SPEC}}` · Print resolution `{{SPEC}}` · Ink/toner type `{{SPEC}}` · Media range `{{SPEC}}`

**Colour-managed workflow:** We manage colour from file to finished print, so tones stay faithful and consistent from job to job.

**Materials & finishes:** `{{PAPERS}}`, `{{STOCKS}}`, `{{FINISHES}}`

**Quality control (4 checks):**
1. File check: resolution and colour reviewed before printing.
2. Press check: first output inspected against the proof.
3. Finish check: trimming, binding, and surface inspected.
4. Final check: counted, packed, and handed over carefully.

**Behind the scenes:** photo strip (placeholders until real photos arrive)

---

## 6. About (`/about`)

**SEO title:** About PhotoPark | Photo & Digital Printing
**SEO description:** Learn about PhotoPark, our story, our values, and the team turning your files into prints.

**Header:** Prints made with care.

**Story (draft; owner to personalise):**
PhotoPark exists because a photograph deserves better than a screen. We started with a simple idea: make professional-grade printing feel personal, whether the job is a single frame for a living room or a run of albums for a photographer's clients. `{{OWNER_TO_ADD: founding year, founder story, local roots}}`

**Mission:** To turn digital memories and designs into physical products people are proud to hold, display, and share.

**Values (3 cards)**
- **Quality first**: Colour, detail, and finish checked, every time.
- **Honest advice**: If a file won't print well, we'll tell you, and show you what will.
- **Respect for your work**: Your photographs and designs are treated with care and kept private.

**Milestones timeline:** `{{OWNER_TO_ADD}}` (hide until supplied)
**Team (up to 4):** `{{NAME}}`, `{{ROLE}}`, `{{PHOTO}}` (hide until supplied)

---

## 7. Contact (`/contact`)

**SEO title:** Contact PhotoPark | Get a Print Quote
**SEO description:** Get in touch with PhotoPark for a print quote. WhatsApp, call, or email us.

**Header:** Let's print something. / The quickest way to a quote is a message with a few details.

**Contact cards**
- WhatsApp: `{{WHATSAPP_DISPLAY}}` (button: Chat on WhatsApp)
- Phone: `{{PHONE}}` (button: Call Now)
- Email: `{{EMAIL}}` (button: Send an Email)
- Visit us: `{{ADDRESS}}`, `{{CITY}}`
- Hours: `{{HOURS}}`

**What to include in your message (checklist card)**
1. What you want printed (prints, album, cards, poster…)
2. Size and quantity
3. Paper or finish preference, if any
4. Your deadline
5. Your files, or a sample if they're large

**Map:** static placeholder block; link to `{{GOOGLE_MAPS_URL}}` ("Open in Google Maps").

---

## 8. Image shot list (to request from the owner)

1. Logo as SVG or transparent PNG (the current one has a white background).
2. 6-10 photos of finished prints (close-ups showing detail and colour).
3. 2-3 photos of albums or books (open and closed).
4. Cards/invitations flat-lay.
5. Large-format or canvas piece on a wall.
6. The press in operation, plus the operator at work.
7. The shopfront/studio exterior and interior.
8. Team portrait(s).
9. Packaging/finished order ready for pickup.

Until real photos arrive, use neutral placeholders and keep them in `public/images/placeholders/` so they're easy to swap.