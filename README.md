# Treat on Street Trust — Premium Animal Welfare Website

A responsive frontend-only website built with React, Vite and Tailwind CSS v4 (with custom CSS for the premium visual system).

## Run locally

1. Install Node.js LTS.
2. Extract this ZIP and open the folder in VS Code.
3. Open the terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`. You can deploy this folder using Vercel, Netlify or another static hosting provider.

## Pages / sections included

This is a single-page responsive website with navigation anchors for:

- Home / hero and NGO introduction
- About the trust and its values
- Rescue, treatment, safe care and community awareness
- Impact counter: 13,000+ animals rescued (as supplied by the trust/user)
- Real stories section using the original publication/story-page photos supplied by the trust
- Shared trust activity gallery with image lightbox (original supplied images)
- Injured animal report form
- Volunteer interest form
- Adoption / fostering enquiry
- Donation details, UPI copy button and supplied QR image
- Contact, WhatsApp, phone, email, Instagram and YouTube

## Frontend form behaviour (important)

The injured-animal report and volunteer forms are frontend-only. On submit, they open a WhatsApp chat with a pre-filled message to the supplied trust contact number. No information is stored in a database. The report form's photo field is not automatically uploaded; the user must attach the selected photo manually in the WhatsApp chat after it opens.

There is no real-time rescue dispatch, login, admin dashboard, payment gateway, donation receipt, database, or file storage in this frontend build. These require a backend and operational setup in a later phase.

## Trust details currently displayed

- Name: Treat on Street Trust
- Location: Bharatpur, Rajasthan
- UPI ID: TREATONSTREET@SBI
- Contact: +91 98879 72610
- Email: treatonstreet766@gmail.com
- Instagram: https://www.instagram.com/treatonstreetbtp?cnvx=MTJhc25hOXZ4a2N4Mw==
- YouTube: https://youtube.com/@treatonstreetbtp?si=zrOyiMyL9HV3Yd_w

These details and the payment QR/recipient should be confirmed by the trust before the site goes live. The shared gallery images include printed material/activity records; replace or supplement them with original rescue photographs approved for public use. Stock animal images are illustrative, not represented as documented trust rescues.

## Project structure

```text
src/
  assets/       # supplied logo, QR and shared images
  main.jsx      # React website and frontend interactions
  style.css     # responsive visual system + Tailwind import
index.html
package.json
vite.config.js
```


## Original materials supplied by Treat on Street Trust

The project includes the organisation logo, original donation QR image, publication cover and the story/activity-page photographs from the supplied WhatsApp ZIP. The story pages are displayed as original images rather than rewritten text, so their wording and details are preserved. The UPI ID shown on the donation section is `TREATONSTREET@SBI`; donors should confirm the payee name in their UPI app before paying.

The report and volunteer forms open WhatsApp with a prefilled message. They do not save submissions to a database in this frontend-only version. A selected animal photo must be attached manually in WhatsApp.
