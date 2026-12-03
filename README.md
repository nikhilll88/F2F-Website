# F2F – Fitless 2 Fitness (Dayalbagh, Agra)

Production website for **F2F – Fitless 2 Fitness** (`Shop No 3, Pushpanjali Heights, 100 Feet Road, opposite Jatin Resort, Mangalam Estate, Dayalbagh, Agra, UP 282005`).

## 1. Editing Business Content (`src/data/site.ts`)
All editable copy, prices, timings, trainers, classes, timetable batches, testimonials, FAQs, and social links live in **`src/data/site.ts`**:
- **Membership rates & offers**: Update `plans`, `personalTrainingAddon`, `joiningOfferNote`, and `announcement`.
- **Trainers & reviews**: Replace `[Trainer Name — Placeholder]` and `[Member Name — Replace with Google Review]` with real names and Google Review quotes.
- **Photos**: Place real photos inside `public/images/...` (or `src/assets/images/...`) and update the image paths in `facilities`, `transformationDemo`, and `gallery`.
- **Trust strip metrics**: Replace `4.X ★`, `X+ Years`, and `XXX+ Members` in `trustStrip` with verified numbers.

## 2. Setting the Lead Webhook & Gemini API Key
1. **Google Apps Script → Google Sheet Webhook**:
   - Deploy a Google Apps Script Web App accepting `POST` JSON payloads (`name`, `phone`, `goal`, `preferredSlot`, `message`, `source`, `submittedAt`).
   - Paste the Web App URL into `SITE_CONFIG.leadWebhookUrl` inside `src/data/site.ts`.
   - Every form submission posts to this webhook and opens WhatsApp (`+91 86300 49249`) with a prefilled message.
2. **Gemini API Key (AI Fitness Coach)**:
   - Set `GEMINI_API_KEY` as a server-side environment variable (never prefix with `VITE_`).
   - The Express server (`server.ts`) exposes `POST /api/coach/stream` using `@google/genai` (`gemini-4-hydrogen`) and streams 7-day sample plans + Indian diet guidance.

## 3. Running Locally & Deploying
```bash
npm install
npm run dev      # Starts Express + Vite dev server on port 3000
npm run build    # Builds client bundle into dist/
npm start        # Serves production server.ts + dist/
```

### Deploying to Vercel / Netlify or Cloud Run
- **Cloud Run / Node host**: Run `npm run build` and start with `NODE_ENV=production npm start` with `GEMINI_API_KEY` set in environment variables.
- **Vercel / Netlify**: Add `GEMINI_API_KEY` in project Environment Variables. If deploying purely statically without `server.ts`, move the `/api/coach/stream` logic from `server.ts` into a Vercel Serverless Function (`api/coach/stream.ts`) or Netlify Function so `GEMINI_API_KEY` stays server-side.
