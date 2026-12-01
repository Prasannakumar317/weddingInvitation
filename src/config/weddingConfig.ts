export interface EventTheme {
  key: 'haldi' | 'mehendi' | 'sangeet' | 'engagement' | 'wedding' | 'reception';
  badgeBg: string;
  badgeText: string;
  accentColor: string;
  cardGradient: string;
  borderGlow: string;
  buttonBg: string;
  buttonText: string;
}

export interface WeddingEvent {
  id: string;
  enabled: boolean;
  name: string;
  subtitle: string;
  date: string;
  time: string;
  /** Optional ISO datetime in Asia/Kolkata (+05:30) for accurate .ics calendar exports */
  isoStart?: string;
  isoEnd?: string;
  venue: string;
  address: string;
  mapsUrl: string;
  description: string;
  dressCode: string;
  image: string;
  theme: EventTheme;
}

export interface LoveStoryMilestone {
  id: string;
  era: string;
  title: string;
  dateLabel: string;
  description: string;
  image: string;
  motif: 'spark' | 'friendship' | 'ring' | 'lotus' | 'mandap';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category:
    | 'Couple Portraits'
    | 'Pre-Wedding'
    | 'Engagement'
    | 'Candid Memories'
    | 'Traditional Wedding';
  caption: string;
}

/**
 * CENTRALIZED WEDDING CONFIGURATION
 * --------------------------------------------------------------------------
 * Replace the bracketed placeholders below with your actual wedding details.
 * Keep `[Image Files]` and `[Audio File]` paths pointed to `/public/images/...`
 * and `/public/audio/...` or replace them with your own hosted assets.
 */
export const weddingConfig = {
  couple: {
    brideName: '[Bride Name]',
    groomName: '[Groom Name]',
    brideIntro:
      'Graceful at heart and deeply rooted in timeless traditions, [Bride Name] brings warmth, laughter, and quiet elegance to every moment shared with those she loves.',
    groomIntro:
      'Thoughtful, grounded, and endlessly devoted, [Groom Name] cherishes family, heartfelt stories, and building a joyful life side by side.',
    brideParents: '[Names]',
    groomParents: '[Names]',
    /** Optional explicit initials (e.g. "A" and "R"). Leave blank to auto-derive when names are updated. */
    customInitials: {
      bride: '',
      groom: '',
    },
    quote:
      '"Two souls, one sacred promise — woven together by grace, heritage, and eternal love."',
  },

  dates: {
    weddingDate: '[Wedding Date]',
    weddingTime: '[Wedding Muhurtham]',
    receptionDate: '[Reception Date]',
    receptionTime: '[Reception Time]',
    /**
     * Set a real ISO-8601 date in Asia/Kolkata (+05:30), e.g. "2027-02-14T10:30:00+05:30".
     * While left empty, the countdown shows a live preview countdown with a setup note.
     */
    weddingDateTimeISO: '',
    receptionDateTimeISO: '',
    timezone: 'Asia/Kolkata',
  },

  venue: {
    name: '[Venue Name]',
    address: '[Complete Address]',
    googleMapsLink: '[Maps URL]',
    /**
     * Optional Google Maps Embed URL (from Google Maps -> Share -> Embed a map -> src="...").
     * When provided, an interactive embedded map is rendered in the Venue section.
     */
    googleMapsEmbedUrl: '',
    timingsSummary: {
      wedding: '[Wedding Date] • [Wedding Muhurtham]',
      reception: '[Reception Date] • [Reception Time]',
    },
    image: '/images/venue-palace.jpg',
  },

  contact: {
    /** Format with country code, e.g. "919876543210" (digits only work best for wa.me) */
    whatsappNumber: '[Country Code and Mobile Number]',
    rsvpDeadlineNote: 'Kindly share your confirmation at your earliest convenience.',
  },

  /** Replace `[Image Files]` paths below with your couple photographs in `/public/images/` */
  media: {
    couplePhotographsPlaceholder: '[Image Files]',
    heroPhoto: '/images/hero-couple.jpg',
    bridePhoto: '/images/bride-portrait.jpg',
    groomPhoto: '/images/groom-portrait.jpg',
    ogPreviewImage: '/images/og-preview.jpg',
  },

  /** Replace `[Audio File]` with your licensed instrumental MP3/WAV file in `/public/audio/` */
  music: {
    placeholderLabel: '[Audio File]',
    enabledByDefault: true,
    title: 'Royal Raga Serenade',
    subtitle: 'Traditional Instrumental Melody',
    src: '/audio/wedding-melody.wav',
    defaultVolume: 0.35,
  },

  invitationCard: {
    sacredInvocation: 'Shubh Vivah • With Divine Blessings',
    familyMessage:
      'With immense joy and the blessings of our elders, our families warmly invite you to grace the sacred union of [Bride Name] & [Groom Name]. Your presence and heartfelt blessings are the greatest gift as we begin our forever.',
    receptionDetails: '[Reception Date] • [Reception Time] at [Venue Name]',
  },

  familyBlessings: {
    heading: 'Together With Our Families',
    brideFamilyTitle: "Bride's Parents",
    groomFamilyTitle: "Groom's Parents",
    message:
      'Every ritual becomes brighter, every song sweeter, and every blessing deeper when surrounded by the people who shaped our lives. We cannot wait to welcome you with open arms, warm hospitality, and unforgettable celebrations.',
  },

  loveStory: [
    {
      id: 'first-meeting',
      era: 'Chapter I',
      title: 'First Meeting',
      dateLabel: '[Milestone Date]',
      description:
        'A serendipitous introduction and an effortless conversation that lingered long after the evening ended — the gentle spark that began it all.',
      image: '/images/gallery-prewedding.jpg',
      motif: 'spark',
    },
    {
      id: 'becoming-friends',
      era: 'Chapter II',
      title: 'Becoming Friends',
      dateLabel: '[Milestone Date]',
      description:
        'Countless cups of chai, shared playlists, and unhurried conversations turned a warm acquaintance into our favorite companionship.',
      image: '/images/gallery-candid.jpg',
      motif: 'friendship',
    },
    {
      id: 'the-proposal',
      era: 'Chapter III',
      title: 'The Proposal',
      dateLabel: '[Milestone Date]',
      description:
        'Under golden twilight and quiet stars, one heartfelt question brought a joyful "Yes" that sealed a lifetime of promises.',
      image: '/images/gallery-engagement.jpg',
      motif: 'ring',
    },
    {
      id: 'engagement',
      era: 'Chapter IV',
      title: 'Engagement',
      dateLabel: '[Milestone Date]',
      description:
        'Surrounded by both families, floral garlands, and joyful blessings, we exchanged rings and united two families into one.',
      image: '/images/event-mehendi.jpg',
      motif: 'lotus',
    },
    {
      id: 'wedding-day',
      era: 'Chapter V',
      title: 'Our Wedding Day',
      dateLabel: '[Wedding Date]',
      description:
        'Stepping beneath the sacred mandap to take our seven vows, ready to walk hand-in-hand through every season ahead.',
      image: '/images/event-wedding.jpg',
      motif: 'mandap',
    },
  ] as LoveStoryMilestone[],

  events: [
    {
      id: 'haldi',
      enabled: true,
      name: 'Haldi Ceremony',
      subtitle: 'Golden Blessings & Turmerics',
      date: '[Haldi Date]',
      time: '[Haldi Time]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'An intimate sunlit morning filled with sacred haldi, fragrant marigold petals, folk melodies, and joyful laughter.',
      dressCode: 'Mustard Yellow, Saffron & Ivory Traditional',
      image: '/images/event-haldi.jpg',
      theme: {
        key: 'haldi',
        badgeBg: 'bg-[#D99B16]/15',
        badgeText: 'text-[#8B5E00]',
        accentColor: '#D4AF37',
        cardGradient: 'from-[#FFF9E6] via-[#FFF3CC] to-[#FFFDF5]',
        borderGlow: 'border-[#D4AF37]/60 hover:border-[#C58B10]',
        buttonBg: 'bg-[#B87D0B] hover:bg-[#966406]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
    {
      id: 'mehendi',
      enabled: true,
      name: 'Mehendi Celebration',
      subtitle: 'Henna, Jasmine & Courtyard Songs',
      date: '[Mehendi Date]',
      time: '[Mehendi Time]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'Lush emerald drapes, intricate bridal henna artistry, floral bangles, and acoustic melodies beneath the courtyard arches.',
      dressCode: 'Emerald Green, Mint & Warm Ivory',
      image: '/images/event-mehendi.jpg',
      theme: {
        key: 'mehendi',
        badgeBg: 'bg-[#123F35]/12',
        badgeText: 'text-[#123F35]',
        accentColor: '#123F35',
        cardGradient: 'from-[#F4FAF7] via-[#E8F4EE] to-[#FFFDF8]',
        borderGlow: 'border-[#123F35]/35 hover:border-[#123F35]/70',
        buttonBg: 'bg-[#123F35] hover:bg-[#0B2A23]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
    {
      id: 'sangeet',
      enabled: true,
      name: 'Sangeet Night',
      subtitle: 'Music, Dance & Royal Revelry',
      date: '[Sangeet Date]',
      time: '[Sangeet Time]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'An enchanting evening of choreographed family performances, shimmering chandeliers, dhol beats, and celebration under the stars.',
      dressCode: 'Royal Plum, Deep Purple & Champagne Gold',
      image: '/images/event-sangeet.jpg',
      theme: {
        key: 'sangeet',
        badgeBg: 'bg-[#4C1D57]/12',
        badgeText: 'text-[#4C1D57]',
        accentColor: '#6D287D',
        cardGradient: 'from-[#FAF4FC] via-[#F2E6F7] to-[#FFFDF8]',
        borderGlow: 'border-[#6D287D]/35 hover:border-[#D4AF37]',
        buttonBg: 'bg-[#4C1D57] hover:bg-[#381240]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
    {
      id: 'engagement',
      enabled: true,
      name: 'Engagement Ceremony',
      subtitle: 'The Ring Exchange & Ashirwad',
      date: '[Engagement Date]',
      time: '[Engagement Time]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'Two families gather in formal warmth to bless the couple as they exchange rings and heartfelt promises.',
      dressCode: 'Blush Pink, Champagne & Heritage Silks',
      image: '/images/gallery-engagement.jpg',
      theme: {
        key: 'engagement',
        badgeBg: 'bg-[#650F29]/10',
        badgeText: 'text-[#650F29]',
        accentColor: '#C57B84',
        cardGradient: 'from-[#FFF6F7] via-[#FCEBED] to-[#FFFDF8]',
        borderGlow: 'border-[#E8B4B8] hover:border-[#650F29]/60',
        buttonBg: 'bg-[#650F29] hover:bg-[#4A0A1D]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
    {
      id: 'wedding',
      enabled: true,
      name: 'Wedding Ceremony',
      subtitle: 'Sacred Muhurtham & Saptapadi',
      date: '[Wedding Date]',
      time: '[Wedding Muhurtham]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'Witness the royal Baraat arrival, Jaimala beneath showering rose petals, and the sacred Vedic vows around the ceremonial fire.',
      dressCode: 'Royal Indian Traditional • Burgundy, Gold & Ivory',
      image: '/images/event-wedding.jpg',
      theme: {
        key: 'wedding',
        badgeBg: 'bg-[#650F29]/15',
        badgeText: 'text-[#650F29]',
        accentColor: '#650F29',
        cardGradient: 'from-[#FDF4F5] via-[#F9E7EA] to-[#FFF9EE]',
        borderGlow: 'border-[#D4AF37]/70 hover:border-[#650F29]',
        buttonBg: 'bg-[#650F29] hover:bg-[#350B18]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
    {
      id: 'reception',
      enabled: true,
      name: 'Grand Reception',
      subtitle: 'Candlelight Banquet & Toasts',
      date: '[Reception Date]',
      time: '[Reception Time]',
      venue: '[Venue Name]',
      address: '[Complete Address]',
      mapsUrl: '[Maps URL]',
      description:
        'An opulent evening banquet of royal cuisine, live classical fusion music, warm toasts, and celebration with the newlyweds.',
      dressCode: 'Midnight Navy, Rose Gold & Evening Couture',
      image: '/images/event-reception.jpg',
      theme: {
        key: 'reception',
        badgeBg: 'bg-[#142347]/12',
        badgeText: 'text-[#142347]',
        accentColor: '#B76E79',
        cardGradient: 'from-[#F4F6FB] via-[#E9EEF7] to-[#FFF9F6]',
        borderGlow: 'border-[#B76E79]/50 hover:border-[#142347]/70',
        buttonBg: 'bg-[#142347] hover:bg-[#0C1630]',
        buttonText: 'text-[#FFF8E7]',
      },
    },
  ] as WeddingEvent[],

  gallery: [
    {
      id: 'gal-1',
      src: '/images/hero-couple.jpg',
      alt: 'Royal Couple Portrait beneath palace arch',
      category: 'Couple Portraits',
      caption: 'Beneath the heritage palace arch in twilight gold',
    },
    {
      id: 'gal-2',
      src: '/images/gallery-prewedding.jpg',
      alt: 'Pre-wedding palace colonnade walk',
      category: 'Pre-Wedding',
      caption: 'Golden hour stroll through timeless sandstone corridors',
    },
    {
      id: 'gal-3',
      src: '/images/gallery-engagement.jpg',
      alt: 'Engagement ring exchange with bridal mehendi',
      category: 'Engagement',
      caption: 'Hands adorned in henna, sealed with a timeless promise',
    },
    {
      id: 'gal-4',
      src: '/images/gallery-candid.jpg',
      alt: 'Candid couple portrait amidst falling rose petals',
      category: 'Candid Memories',
      caption: 'Unscripted laughter amidst a shower of crimson petals',
    },
    {
      id: 'gal-5',
      src: '/images/bride-portrait.jpg',
      alt: 'Traditional bridal portrait in burgundy and gold',
      category: 'Traditional Wedding',
      caption: 'Timeless bridal grace in burgundy silk & heritage kundan',
    },
    {
      id: 'gal-6',
      src: '/images/groom-portrait.jpg',
      alt: 'Royal groom portrait in ivory and champagne sherwani',
      category: 'Couple Portraits',
      caption: 'Regal elegance in handwoven ivory and champagne zari',
    },
    {
      id: 'gal-7',
      src: '/images/event-wedding.jpg',
      alt: 'Royal wedding mandap adorned with roses and gold drapes',
      category: 'Traditional Wedding',
      caption: 'The sacred mandap awaiting seven eternal vows',
    },
    {
      id: 'gal-8',
      src: '/images/venue-palace.jpg',
      alt: 'Illuminated palace courtyard with reflecting pool',
      category: 'Pre-Wedding',
      caption: 'Lanterns and reflecting waters at the royal courtyard',
    },
  ] as GalleryPhoto[],
};
