export type Photo = { src: string; alt: string; position?: string };

export const invitation = {
  names: {
    display: 'Aritra & Sudipta', monogram: 'A & S', bengali: 'অরিত্র রায় ও সুদীপ্তা মাঝি',
    people: [
      { first: 'Aritra', full: 'Aritra Roy', nick: 'Abhi', photo: { src: '/images/aritra.webp', alt: '' } as Photo | null },
      { first: 'Sudipta', full: 'Sudipta Majhi', nick: 'Rumpi', photo: { src: '/images/sudipta.webp', alt: '' } as Photo | null },
    ],
  },
  event: {
    title: 'Engagement Ceremony',
    start: '2027-01-20T19:00:00+05:30',
    end: process.env.APPROVED_EVENT_END || null,
    timezone: 'Asia/Kolkata',
    date: 'Wednesday, 20 January 2027',
    dateBn: 'বুধবার, ২০ জানুয়ারি ২০২৭',
    dateParts: ['Wednesday', '20', 'January', '2027'],
    time: '7:00 PM onwards', timeBn: 'সন্ধ্যা ৭টা থেকে',
    venue: 'Dream', address: 'Dingalberia More',
    maps: 'https://maps.app.goo.gl/eBCL4qcgVgxQH47Y6',
    itinerary: [
      { time: '6:30 PM', title: 'Guest Welcome', bn: 'অতিথি অভ্যর্থনা', detail: 'A warm welcome to our loved ones as the celebration begins.', icon: 'flowers' },
      { time: '7:00 PM', title: 'Celebration Begins', bn: 'অনুষ্ঠানের সূচনা', detail: 'An evening filled with happiness and togetherness.', icon: 'lantern' },
      { time: '7:30 PM', title: 'Ring Ceremony', bn: 'আংটি বদলের অনুষ্ঠান', detail: 'A beautiful promise and the beginning of a new chapter.', icon: 'rings' },
      { time: '9:00 PM', title: 'Dinner', bn: 'নৈশভোজ', detail: 'Join us for a delightful dinner as we celebrate this special occasion.', icon: 'dinner' },
    ],
    dressCode: 'Pastel',
    swatches: [
      ['Blush Pink', '#EBCDD3'], ['Sage Green', '#B8C5AB'], ['Lavender', '#DDD1E9'],
      ['Powder Blue', '#CCDDE9'], ['Peach', '#F1CCB7'], ['Ivory', '#FAF5EE'],
    ],
  },
  palette: {
    paper: '#FAF5EE', secondary: '#F2E9E1', blush: '#EBCDD3', rose: '#C78F9B', sage: '#B8C5AB',
    lavender: '#DDD1E9', gold: '#B59A70', ink: '#59443C', muted: '#92796D', border: '#DED3C4',
  },
  media: {
    couple: { src: '/images/evening.webp', alt: 'Aritra and Sudipta standing together under pink flowers', position: 'center' } as Photo | null,
    gallery: [] as Photo[],
    audio: '/audio/engagement-theme.wav',
    corner: '/images/corner.webp', bottom: '/images/bottom.webp', divider: '/images/divider.webp',
    branch: '/images/branch.webp', seal: '/images/seal.webp', envelope: '/images/envelope.webp',
    flap: '/images/flap.webp', pocket: '/images/pocket.webp', rings: '/images/rings.webp',
    closingPortrait: '/images/engaged.webp',
  },
  features: {
    envelopeOpening: true, scratchDateReveal: true, countdown: true, backgroundMusic: true,
    coupleIntroduction: true, gallery: true, dressCode: true, calendar: true, sharing: true,
    languageSwitcher: false, rsvp: false,
  },
  canonical: process.env.INVITATION_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined),
  copy: {
    personalHeading: 'The Beginning of Forever',
    revealHint: ['A beautiful surprise awaits beneath.', 'Scratch the card to reveal our special day.'],
    opening: { en: 'A little invitation to a beautiful beginning.', bn: 'এক সুন্দর শুরুর ছোট্ট আমন্ত্রণ।' },
    hero: { en: 'Two hearts. One promise. A beautiful beginning.', bn: 'দুটি হৃদয়, একটি প্রতিশ্রুতি, এক সুন্দর সূচনা।', occasion: 'We’re Getting Engaged!', occasionBn: 'আমাদের বাগদান' },
    invitation: {
      en: ['With hearts full of happiness, we invite you to join us as we celebrate a beautiful new chapter in our lives.', 'Your presence, blessings and warm wishes will make this special evening even more meaningful.', 'Come celebrate our engagement and share in the joy of our new beginning.'],
      bn: ['আনন্দে ভরা হৃদয়ে, আমাদের জীবনের এক সুন্দর নতুন অধ্যায়ের সূচনায় আপনাদের সাদর আমন্ত্রণ জানাই।', 'আপনাদের উপস্থিতি, আশীর্বাদ ও শুভকামনায় আমাদের এই বিশেষ সন্ধ্যা আরও স্মরণীয় হয়ে উঠুক।', 'আমাদের বাগদানের আনন্দে আপনাদের পাশে পেতে চাই।'],
    },
    countdown: ['Counting Down to Our Special Day', 'অপেক্ষা শুধু সেই বিশেষ দিনের'],
    scratch: ['A Date to Remember', 'একটি স্মরণীয় দিন'],
    revealed: ['The date is revealed. Let the countdown begin!', 'দিনটি জানা হয়ে গেল, এবার অপেক্ষার পালা!'],
    couple: ['Two Hearts, One Promise', 'দুটি হৃদয়, একটি প্রতিশ্রুতি'],
    timeline: ['An Evening to Remember', 'একটি স্মরণীয় সন্ধ্যা'],
    dress: ['Dress in Pastels', 'প্যাস্টেল রঙে সেজে আসুন'],
    dressDetail: 'Join us in soft, beautiful pastel shades as we celebrate an evening filled with love and happiness.',
    gallery: ['Little Moments, Beautiful Memories', 'ছোট ছোট মুহূর্ত, সুন্দর স্মৃতি'],
    venue: ['Where We Celebrate', 'অনুষ্ঠানস্থল'],
    venueDetail: 'We look forward to welcoming you to an evening filled with happiness, blessings and celebration.',
    directionsBn: 'পথনির্দেশ',
    closing: {
      heading: ['Your Presence Is Our Greatest Joy', 'আপনাদের উপস্থিতিই আমাদের সবচেয়ে বড় আনন্দ'],
      en: ['Some moments become even more beautiful when shared with the people who matter most.', 'We would love to have you with us as we celebrate this special beginning.'],
      bn: ['প্রিয়জনদের সঙ্গে ভাগ করে নিলে কিছু মুহূর্ত আরও সুন্দর হয়ে ওঠে।', 'আমাদের এই বিশেষ সূচনার আনন্দে আপনাদের উপস্থিতি একান্তভাবে কাম্য।'],
    },
    description: 'Join us in celebrating the engagement of Aritra Roy and Sudipta Majhi on 20 January 2027.',
    share: 'Join us in celebrating our engagement on 20 January 2027 at Dream, Dingalberia More.',
  },
};

