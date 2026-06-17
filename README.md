# Luma Dental Studio Dentist Website Template

A premium one-page dental clinic website template built with Vite, React, TypeScript, Tailwind CSS, and lucide-react icons.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Main Sections

- Bright hero with a 4-image background carousel
- Trust strip with rating, experience, patients served, and emergency support
- About clinic and optional video placeholder
- Services / treatments with cursor-aware preview images
- Pinned horizontal patient journey on desktop
- Sticky background storytelling section
- Before/after smile result cards with patient-results disclaimer
- Dentist/team profiles
- Testimonial marquee
- Appointment request CTA form
- FAQ accordion
- Footer with clinic contact details

## Image And Video Notes

Most content lives in `src/data/siteContent.ts`. Replace the remote Unsplash URLs with approved clinic photography before client delivery. Use bright, clean images of real treatment rooms, team members, smile consultations, dental tools, and reception areas.

The "Inside Our Clinic" block is a non-autoplay video placeholder with a poster image and play-button styling. Connect it to a real walkthrough video, modal, or embedded player if the clinic has approved video content.

## Animation Notes

Motion is intentionally restrained:

- Hero images crossfade and pause on hover.
- Scroll reveals use IntersectionObserver and respect `prefers-reduced-motion`.
- Desktop journey cards pin vertically while moving horizontally with transform-based motion.
- Sticky storytelling uses CSS sticky positioning with cards moving over a bright background image.
- CTA links have a subtle magnetic hover effect on pointer devices.
- Testimonials use a CSS marquee that pauses on hover and disables under reduced-motion settings.

No additional animation dependency was added; the interactions are implemented with React, CSS transforms, and browser APIs.
