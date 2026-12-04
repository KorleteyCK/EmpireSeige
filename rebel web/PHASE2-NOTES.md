# Empire Seige: Phase 02 front end

Open index.html through any web server (or upload the whole folder to your host). Folders: css/, js/, images/.

## What works now (all saved in the visitor's browser)
- Hold to enlist, "Downloading your stubbornness", then a popup: name + email, 3-question quiz, House reveal. House, code and profile are saved, so returning visitors skip it. The store is blocked until onboarding is done.
- Store (Chapter 01): Bandana (free personalisation), Scarf (Big/Small), Tank and Jorts (reserve with deposit or pay in full), Tee (coming soon).
- Bag drawer in the top bar: edit size/style/reserve/personalisation, quantity, remove, rewards, subtotal, delivery, discount, balance.
- GH₵ / ₦ switch. Points: 10 per purchase piece, 5 per reservation. Rewards at 50 / 100 / 120 / 250, each usable once.
- Checkout, order references (ES-XXXXXX), 6-stage tracking, reservation balance flow, #admin preview to advance statuses.
- Siege Board always on the side (a drawer on phones). Our Story morph (#story). Empire Experience with a page and gallery per night (#events).

## Not live (needs the server, next step)
- Orders, points, Houses and codes only exist in each visitor's browser. You cannot see their orders, House scores do not add up across people, and codes (RBL-001...) restart at 001 on every device.
- Paystack: put your public key in PAYSTACK_PUBLIC_KEY (js/app.js). The popup opens, but payments cannot be verified without a server, so orders are marked "payment reported".
- No confirmation emails, no real admin login, no delivery integration.
- Until then, customers send you the order message (WhatsApp button once WHATSAPP is set).

## Placeholders to replace (marked PLACEHOLDER in js/app.js)
Scarf prices, Tank/Jorts full prices, DELIVERY_FEE, the naira rate, MoMo details, event dates and photos (images/events/<id>/...), product photos (images/products/...).
