# Aritra & Sudipta · Engagement Invitation

A bilingual engagement invitation built with Next.js App Router, strict TypeScript, Tailwind CSS, Framer Motion and the native Canvas and Audio APIs.

## Run locally

Use Node.js 22 or newer and npm. The first install requires npm registry access. The fonts are bundled in `app/fonts/` and the build serves them from the same origin to guests.

On Windows, double-click `Start Invitation.cmd` from the project folder. It checks that Node.js and npm are available, installs dependencies on the first run, and starts the development server.

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000 for development. Use a production build to check metadata, the image optimizer and link previews.

## Deploy to Vercel

1. Import the repository as a Next.js project. Use the default build and output settings.
2. Set `INVITATION_URL` to the exact public HTTPS address guests will share. On Vercel the production project domain is used when this setting is omitted. On local or other unset environments sharing uses the current origin and path.
3. Check production deployment access as a signed-out visitor, including the Open Graph image and `/calendar` download. The invitation sends noindex and nofollow metadata and is designed for anyone with the link.
4. Confirm the Bengali copy, media and destination before distributing the link. Keep original or unapproved files outside `public/`.

## Personalize the invitation

Edit [config/invitation.ts](config/invitation.ts) for the names and nicknames, provisional Bengali spellings, timestamp, display dates and times, timezone, venue, Maps URL, itinerary, pastel shades, palette, bilingual copy and feature flags. Whenever the date changes, update the timestamp and displayed bilingual date, date parts and sharing/metadata copy together.

- The hero uses the supplied full-length illustration. Set its `src`, `alt` and optional CSS `position` under `media.couple`, or set the entry to `null` to show the monogram.
- Put approved portrait or gallery WebP/AVIF files under `public/images/`, then configure `names.people[].photo` and `media.gallery` with their public paths, alt text and optional image position. The current portrait cards use botanical initials. The gallery appears once it contains approved documentary photos.
- The included instrumental loop lives at `public/audio/engagement-theme.wav`. To change tracks, update `media.audio` in `config/invitation.ts`. Music starts when guests open the invitation unless they switch it off. The choice lasts for the session.
- Use `features` to control the envelope, scratch card, countdown, music, couple introduction, gallery, dress code, calendar and sharing. RSVP and the optional language switcher are reserved and disabled. The site displays both languages by default.

## Calendar

The download works with Apple Calendar, Outlook and other ICS-compatible apps. Google Calendar accepts the file via import. Leave `APPROVED_EVENT_END` empty until an end time is approved. The event then has no DTEND, and the menu offers the universal file. Setting an approved ISO 8601 end timestamp with an explicit offset enables the direct Google Calendar link and adds DTEND to the file.

## Outstanding client approvals

- Confirm the Bengali name spellings and final Bengali invitation text.
- Supply the two individual portraits and any documentary gallery photos approved for publishing.
- Review the included music before publishing.
- Confirm the canonical deployment URL and approve an end time if a direct Google Calendar link is desired.

