# Royal Indian Luxury Wedding Invitation Website

A responsive, interactive, luxury Indian wedding invitation built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Cinematic Opening Gate**: Royal burgundy palace doors with golden wax seal, floral corners, hanging toran garland, floating petals, glowing "Open Invitation" CTA, and "Skip Opening".
- **Sticky Navigation Bar**: Custom wedding monogram crest, active section highlighting, smooth scrolling, and responsive mobile drawer.
- **Hero & Couple Introduction**: Palace arch framing, golden particle atmosphere, handwritten *Great Vibes* couple typography, and matching bride & groom portrait arches.
- **Our Love Story**: Alternating editorial timeline covering customizable milestones.
- **Interactive Invitation Card**: Warm ivory & gold patrika card that unfolds on click to reveal the Muhurtham, venue, reception, and family message.
- **Live Wedding Countdown (`Asia/Kolkata`)**: Real-time countdown displaying Days, Hours, Minutes, and Seconds, switching to `"Our Forever Begins Today"` once the ceremony begins.
- **Wedding Events & Schedule**: Enable/disable individual ceremonies (Haldi, Mehendi, Sangeet, Engagement, Wedding Ceremony, Reception), each with a distinct color theme, Google Maps directions, and downloadable `.ics` calendar files.
- **Interactive Flower Shower**: Floating `"Shower Your Blessings"` button triggering lightweight rose petals, golden sparkles, and a toast message.
- **Editorial Masonry Gallery & Lightbox**: Preserves original image aspect ratios with category filters, keyboard navigation, and mobile touch swipe gestures.
- **Venue & Maps**: Venue details, timings, optional embedded Google Map, and direct Google Maps directions.
- **RSVP & WhatsApp Integration**: Validated RSVP form with a pre-filled WhatsApp RSVP link (no backend database required).
- **Background Music Player**: Play, pause, mute, smooth fade-in/out, session preference persistence, and interaction-gated playback.

## Quick Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Customizing Wedding Details

Open [`src/config/weddingConfig.ts`](src/config/weddingConfig.ts) to update all placeholders:

- **Couple Names & Parents**: `brideName`, `groomName`, `brideParents`, `groomParents`
- **Dates & Times**: `weddingDate`, `weddingTime`, `receptionDate`, `receptionTime`, and `weddingDateTimeISO` (in `Asia/Kolkata`, e.g. `2027-02-14T10:30:00+05:30`)
- **Venue & Maps**: `venue.name`, `venue.address`, `venue.googleMapsLink`, and optional `venue.googleMapsEmbedUrl`
- **WhatsApp Number**: `contact.whatsappNumber` (include country code, e.g. `919876543210`)
- **Photographs & Music**: Replace files in `public/images/` and `public/audio/` or update the paths in `weddingConfig.ts`
- **Events**: Toggle `enabled: true | false` on any event in `weddingConfig.events`

Also update the `<title>` and Open Graph `<meta>` tags in `index.html` with your final names, date, and venue.
