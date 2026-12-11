import type { Dictionary } from './index';

export const enUS: Dictionary = {
  meta: {
    siteName: 'SDGs in Brazil',
    routes: {
      home: {
        title: 'SDGs in Brazil | UN Global Compact – Brazil Network at UN Headquarters',
        description:
          'The forum of Brazilian business leaders at United Nations Headquarters in New York during UN General Assembly week. Revisit the 2026 edition and get notified about 2027.',
      },
      editions: {
        title: 'Editions | SDGs in Brazil',
        description:
          'The SDGs in Brazil archive: speakers, figures and official records of each edition at UN Headquarters in New York.',
      },
      e2026: {
        title: 'SDGs in Brazil 2026 | Toward 2030: Time to Prove It',
        description:
          'Speakers, figures and record of the 2026 edition of SDGs in Brazil, held on September 18, 2026 at UN Headquarters in New York during UNGA-81 week.',
      },
      e2025: {
        title: 'SDGs in Brazil 2025 | Official gallery',
        description:
          'Official photo gallery of the 2025 edition of SDGs in Brazil at United Nations Headquarters in New York.',
      },
    },
  },

  common: {
    dateImage: './assets/data_horizontal_en.png',
    brandsImage: './assets/marcas_en-v2.png',
    brandsAlt:
      '2026 edition — Organized by: UN Global Compact - Brazil Network. Master sponsor: Aegea. Sponsors: Itaú, Nestlé, Motiva. Support: Bradesco, Permanent Mission of Brazil to the UN',
    skipToContent: 'Skip to content',
    backToTop: 'Back to top ↑',
    close: 'Close',
    languageSwitch: 'Switch language',
    interestNotice: {
      title: 'ABOUT REGISTERING YOUR INTEREST',
      body: 'Sending your contact details does not guarantee participation. Attendance at each edition is subject to approval by the organizers and to seat availability.',
    },
  },

  labels: {
    unHqShort: 'UN HQ NY',
    unHqNy: 'UN HEADQUARTERS NY',
    photosCount: (n: number) => `${n} PHOTOS`,
    officialRecord: 'Official Event Record',
    zoomHd: 'Click to view in HD',
    viewDetails: 'View Details →',
    defaultPillar: 'UN Global Compact - Brazil Network',
    sessionType: {
      'Abertura': 'OPENING',
      'Keynote': 'KEYNOTE',
      'Painel': 'PANEL',
      'Entrevista': 'INTERVIEW',
      'Talk': 'TALK',
      'Almoço': 'LUNCH',
      'Encerramento': 'CLOSING',
    },
    speakerCategory: {
      'Keynote': 'KEYNOTE',
      'Painelista': 'PANELIST',
      'Moderador': 'MODERATOR',
      'Liderança Institucional': 'INSTITUTIONAL LEADERSHIP',
    },
  },

  nav: {
    mainLabel: 'Main navigation',
    footerLabel: 'Footer navigation',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    home: 'Home',
    about: 'About',
    edition2026: '2026 Edition',
    context: 'Context',
    pacto: 'Global Compact',
    gallery: 'Gallery',
    social: 'Social',
    faq: 'FAQ',
    partner: 'Partner with us',
    editions: 'Editions',
    edition2025: '2025 Edition',
  },

  phase: {
    nextEdition: 'Next edition',
    dateTba: 'Date to be announced',
    venueTba: 'Venue to be announced',
    status: {
      'em-preparacao': 'In preparation',
      'data-confirmada': 'Date confirmed',
      'inscricoes-abertas': 'Registration open',
    },
    notify: 'Notify me',
    register: 'Register',
    notifySubject: (year: number) => `Notify me – SDGs in Brazil ${year}`,
    mailtoHint: 'Opens your email app with a ready-to-send message to the event team.',
    edition: (year: number) => `${year} Edition`,
  },

  hero: {
    valueProp:
      'The forum that brings Brazilian business leadership to United Nations Headquarters in New York during UN General Assembly week.',
    relive: (year: number) => `Revisit the ${year} edition`,
    countdownLabel: 'COUNTDOWN TO THE OPENING',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    brandsLabel: (year: number) => `${year} EDITION · ORGANIZERS, SPONSORS & SUPPORTERS`,
    photoCredit: 'BACKGROUND PHOTOS · 2025 EDITION',
  },

  preloader: {
    venue: 'UNITED NATIONS HEADQUARTERS · NEW YORK',
    org: 'UN Global Compact - Brazil Network',
    tagline: 'EVIDENCE & REAL IMPACT',
    toward2030: 'TOWARD 2030',
  },

  aboutForum: {
    eyebrow: 'ABOUT SDGS IN BRAZIL',
    title: 'Brazilian business leadership at UN Headquarters.',
    intro:
      'SDGs in Brazil is the UN Global Compact – Brazil Network forum that brings together, in New York during UN General Assembly week, Brazilian companies committed to Agenda 2030.',
    audienceTitle: 'Who it is for',
    audience:
      'CEOs, board members and C-suite executives, especially from participants of the UN Global Compact – Brazil Network, alongside diplomats, government officials and invited guests.',
    deliversEyebrow: 'WHAT SDGS IN BRAZIL DELIVERS',
    delivers: [
      {
        title: 'A stage at UN Headquarters',
        desc: 'Keynotes, panels and interviews inside the United Nations complex in New York, with Brazilian business leadership at the center of the debate.',
      },
      {
        title: 'Dialogue with diplomacy and the multilateral system',
        desc: 'Companies side by side with diplomats, officials and representatives of bodies such as the Permanent Mission of Brazil to the UN and the UN Global Compact.',
      },
      {
        title: "International visibility for Brazil's business agenda",
        desc: "Commitments and results from Brazil's private sector presented during the week the world gathers for the General Assembly.",
      },
      {
        title: 'Evidence instead of intent',
        desc: 'A program built on metrics, cases and verifiable results toward the Sustainable Development Goals.',
      },
    ],
  },

  lastEdition: {
    eyebrow: (year: number) => `LATEST EDITION · ${year}`,
    facts: {
      date: 'Date',
      venue: 'Venue',
      context: 'Context',
      participants: 'Participants',
    },
    participants: 'CEOs, diplomats, officials and experts',
    numbers: {
      sessions: 'content sessions',
      speakers: 'speakers',
      audience: 'attendees',
      photos: 'official photos',
    },
    videoTitle: 'Highlights video',
    videoPending: 'Highlights video in production',
    videoPendingText: 'The best moments of the event will be published here.',
    speakersTitle: (year: number) => `${year} edition speakers`,
    viewEdition: (year: number) => `See the full ${year} edition`,
    viewSchedule: 'See the full program',
    archiveLabel: 'ARCHIVE',
    archiveTitle: 'Every edition of SDGs in Brazil',
    archiveAll: 'See all editions',
  },

  partnerBand: {
    eyebrow: 'PARTNERSHIPS',
    title: (year: number) => `Put your brand behind the ${year} edition of SDGs in Brazil.`,
    cta: 'Become a partner',
  },

  context: {
    eyebrow: 'CONTEXT',
    title: 'Why General Assembly week, in New York.',
    ungaTitle: 'The UN General Assembly',
    ungaBody:
      'Every September, the opening of the General Assembly brings heads of state and government, diplomats and multilateral bodies to New York. It is the week when the global development agenda gets the most attention.',
    agendaTitle: 'Agenda 2030 and the SDGs',
    agendaBody:
      'Adopted in 2015 by UN Member States, Agenda 2030 sets out 17 Sustainable Development Goals. Meeting them also depends on the private sector.',
    whyTitle: 'Why it matters for Brazilian companies',
    statsLabel: 'CONTEXT FIGURES PRESENTED AT THE 2026 EDITION',
  },

  pacto: {
    eyebrow: 'ABOUT THE ORGANIZER',
    title: 'UN Global Compact – Brazil Network',
    globalTitle: 'About the UN Global Compact',
    globalP1:
      'As a special initiative of the UN Secretary-General, the United Nations Global Compact is a call to companies worldwide to align their operations and strategies with ten universal principles in the areas of human rights, labor, environment and anti-corruption.',
    globalP2:
      'Launched in 2000, the Global Compact guides and supports the global business community in advancing UN goals and values through responsible corporate practices. It has more than 20,000 participants across 62 networks covering 77 countries, making it the largest corporate sustainability initiative in the world. There are also 5 Hubs in different regions and 14 additional country managers responsible for implementation in over 20 countries.',
    globalLink: 'Follow @globalcompact · www.unglobalcompact.org ↗',
    brazilTitle: 'The Global Compact – Brazil Network',
    brazilP1:
      'The Global Compact – Brazil Network was created in 2003 and is today the second largest local network in the world, with more than 2,000 participants. The 60-plus projects run in the country mainly cover: Water, Ocean, Waste, Agriculture, Forests, Climate, Human Rights and Labor, Anti-corruption, Engagement and Communication.',
    brazilP2:
      'In Brazil, the Global Compact brings companies together around strategic commitments that strengthen competitiveness, integrity, inclusion and climate action.',
    brazilLink: 'Follow @pactoglobalonubr · www.pactoglobal.org.br ↗',
    logoAlt: 'UN Global Compact - Brazil Network logo',
    stats: [
      { value: '2,000+', label: 'Brazil Network Participants' },
      { value: '393', label: 'Ambition 2030 Orgs' },
      { value: '2M+', label: 'Workers Impacted' },
      { value: '2nd Largest', label: 'Local Network Worldwide' },
    ],
    partnersLabel: (year: number) => `${year} EDITION ORGANIZERS, SPONSORS & SUPPORTERS`,
  },

  social: {
    eyebrow: 'SOCIAL MEDIA',
    title: 'Follow SDGs in Brazil.',
    subtitle: 'News about the next edition and records from past ones on our official profiles.',
  },

  gallery: {
    eyebrow: '2025 EDITION · UN HEADQUARTERS NY',
    title: '2025 edition gallery.',
    subtitle: (count: number) =>
      `Moments from SDGs in Brazil 2025 at United Nations Headquarters — ${count} official photographs.`,
    photoAlt: (id: number) => `SDGs in Brazil 2025 · official photograph no. ${id}`,
    cardTitle: 'SDGs in Brazil 2025',
    dragHint: 'DRAG TO EXPLORE',
    prev: 'Previous photo',
    next: 'Next photo',
    lightboxVenue: '2025 EDITION · UNITED NATIONS HEADQUARTERS · NEW YORK',
    lightboxTitle: (id: number) => `SDGs in Brazil 2025 official photograph no. ${id}`,
    openHd: 'Open in HD ↗',
  },

  faq: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    title: 'Frequently asked questions.',
    titleAccent: 'The forum and the next edition.',
    items: {
      what: {
        q: 'What is SDGs in Brazil?',
        a: "It is the forum that brings Brazilian business leaders to United Nations Headquarters in New York during UN General Assembly week to discuss the role of Brazil's private sector in Agenda 2030 and the Sustainable Development Goals.",
      },
      organizer: {
        q: 'Who organizes it?',
        a: 'It is organized by the UN Global Compact – Brazil Network. Each edition has its own sponsors and supporters; those of the 2026 edition are shown in the Global Compact section.',
      },
      who: {
        q: 'Who can attend?',
        a: 'The audience is made up of CEOs, presidents, board members and C-suite executives, especially from participants of the UN Global Compact – Brazil Network, plus diplomats, government officials and invited guests. Attendance is subject to approval by the organizers and to seat availability.',
      },
      accreditation: {
        q: 'How does UN accreditation work?',
        a: 'Access to the United Nations complex requires individual advance accreditation under UN security rules. Approved participants receive instructions from the organizers by email. Valid travel documents (passport and, where applicable, a visa) are each participant’s responsibility.',
      },
      past: {
        q: 'Where can I see past speakers?',
        a: 'Each edition has its own page in the archive. The 2026 edition includes speakers and figures; the 2025 edition, the official photo gallery.',
      },
      press: {
        q: 'I am a journalist. How do I cover the event?',
        a: 'Journalists need press accreditation specific to each edition, requested from the organizers. Guidance is published once the edition date is confirmed; until then, please use the official channels of the UN Global Compact – Brazil Network.',
      },
    },
    whenQ: (year: number) => `When is the ${year} edition?`,
    whenA: (year: number, date: string | null, venue: string | null) =>
      date
        ? `The ${year} edition takes place on ${date}${venue ? `, ${venue}` : ' (venue to be announced)'}. Details are published on this site.`
        : `The ${year} edition is in preparation. Date and venue have not been announced yet — use "Notify me" to get the confirmation.`,
    sponsorQ: 'How can my company sponsor?',
    sponsorA: (name: string, year: number) =>
      `Contact ${name} from our partnerships team at the email shown in the "Partner with us" section. He will send sponsorship and support information for the ${year} edition.`,
    links: {
      past: 'See editions →',
      press: 'pactoglobal.org.br ↗',
      sponsor: 'Go to "Partner with us" →',
    },
  },

  partner: {
    eyebrow: 'PARTNER WITH US',
    title: (year: number) => `Sponsor the ${year} edition.`,
    body: (year: number) =>
      `The ${year} edition of SDGs in Brazil is in preparation. Talk to our partnerships team to explore sponsorship and support opportunities.`,
    benefitsTitle: 'What your brand gets',
    benefits: [
      { title: 'INSTITUTIONAL VISIBILITY', desc: 'Association with a high-level forum that, in its past editions, took place at United Nations Headquarters in New York.' },
      { title: 'C-SUITE RELATIONSHIPS', desc: 'Qualified contact with leaders from the private sector, government, diplomacy and civil society.' },
      { title: 'IMPACT ASSOCIATION', desc: 'Position your brand at the forefront of the social and environmental agenda and the Sustainable Development Goals.' },
      { title: 'GLOBAL NETWORK', desc: 'Stronger strategic partnerships with organizations committed to evidence and real metrics.' },
    ],
    contactEyebrow: 'PARTNERSHIPS & COMMERCIAL SUPPORT',
    contactBody: 'Talk to our partnerships coordinator to receive sponsorship tiers and benefits for the next edition.',
    contactCta: 'Talk to partnerships →',
    mailSubject: (year: number) => `Sponsorship inquiry – SDGs in Brazil ${year}`,
    notifyTitle: 'Want to attend the next edition?',
    notifyBody: 'Get the confirmation of date, venue and when expressions of interest open.',
  },

  cta: {
    title: (year: number) => `The ${year} edition is already in preparation.`,
    subtitle:
      'Date, venue and the opening of expressions of interest will be announced on this site. Leave your contact to be the first to know.',
    partnerCta: 'Partner with us',
  },

  pageHeader: {
    breadcrumbLabel: 'Breadcrumb',
    realized: 'Past edition',
    archive: 'Archive',
    onThisPage: 'On this page',
  },

  edition: {
    sections: {
      about: 'Opening',
      schedule: 'Program',
      speakers: 'Speakers',
      venue: 'Venue',
      partners: 'Partners',
      gallery: 'Gallery',
      leaders: 'Past figures',
    },
    partnersEyebrow: (year: number) => `${year} EDITION · ORGANIZERS, SPONSORS & SUPPORTERS`,
    partnersTitle: 'Who made this edition possible.',
    dateAlt: 'September 18, 2026 - UN Headquarters - New York',
    title: (year: number) => `SDGs in Brazil ${year}`,
  },

  editionsPage: {
    title: 'SDGs in Brazil editions',
    subtitle: 'Speakers, figures and records of every edition, in one place.',
    statusRealized: 'Held',
    viewEdition: (year: number) => `See the ${year} edition →`,
    contents: {
      schedule: 'Program',
      speakers: 'Speakers',
      gallery: 'Photo gallery',
    },
  },

  about: {
    eyebrow: '2026 EDITION OPENING · UN HEADQUARTERS NY',
    title: 'Toward 2030: Time to Prove It.',
    quote: '"We committed. We acted. Now we prove it."',
    stats: [
      { value: '35%', label: 'of SDG targets are on track for 2030' },
      { value: '18%', label: 'of targets have regressed since 2015' },
      { value: '4 Years', label: 'was the remaining window, in 2026, to deliver Agenda 2030' },
    ],
    diagnosisEyebrow: 'DIAGNOSIS & GLOBAL CONTEXT',
    diagnosisTitle: 'The Urgency of Verifiable Results at UN Headquarters',
    diagnosisP1Before:
      "Ten years after Agenda 2030 was adopted, the world has made real progress, but the UN's 2025 SDG Report is blunt: none of the 17 Goals is moving at the required pace. With a financing gap of ",
    diagnosisP1Highlight: 'US$ 4 trillion per year',
    diagnosisP1After:
      ' across developing countries, these final four years demand empirical proof.',
    diagnosisP2:
      'On the Friday before the UN General Assembly (UNGA-81), Brazilian business leadership took the floor at United Nations Headquarters in New York to show that sustainability is the path to lasting business.',
    metaVenue: 'UNGA-81 · UN HQ NY',
    metaDate: 'SEPTEMBER 18, 2026',
    officialRecord: 'PHOTO · 2025 EDITION',
    brandCity: 'SDGs in Brazil · New York',
    brandVenue: 'United Nations Headquarters',
    photos: [
      { tag: '2025 EDITION · UN HEADQUARTERS', title: '2025 Edition at the United Nations ECOSOC Chamber' },
      { tag: '2025 EDITION · PLENARY', title: 'Business Leadership in Multilateral Dialogue' },
      { tag: '2025 EDITION · DEBATES', title: 'Climate Commitments and a Just Transition' },
    ],
    forcesEyebrow: 'THE 2026 LANDSCAPE',
    forcesTitle: 'Three Simultaneous Forces Defining Global Leadership',
    forcesSubtitle:
      'The market now demands proof rather than intent. Those with empirical substance hold a real competitive advantage.',
    forcesFooterLabel: 'SDGs IN BRAZIL',
    forcesFooterCta: 'EVIDENCE 2026',
    forces: [
      {
        num: 'FORCE 01',
        tag: 'Geopolitics & Markets',
        title: 'The world has reorganized',
        desc: 'Unstable geopolitics, fragmented value chains and new social and environmental criteria are redefining who gets access to markets and global capital.',
      },
      {
        num: 'FORCE 02',
        tag: 'Substance & Metrics',
        title: 'ESG fatigue is real — and here',
        desc: 'The market is going through a moment of growing skepticism toward the ESG agenda — not because the topic lost relevance, but because companies must now show real leadership on sustainability.',
      },
      {
        num: 'FORCE 03',
        tag: 'Compliance & Transparency',
        title: 'Proof is the new standard',
        desc: 'Real-time traceability and new global regulations have made verifiable transparency a minimum requirement.',
      },
    ],
  },

  footer: {
    realization: 'ORGANIZED BY',
    description:
      'The forum of Brazilian business leaders at United Nations Headquarters in New York during UN General Assembly week.',
    copyright: (year: number) =>
      `© ${year} SDGs in Brazil · UN Global Compact - Brazil Network. All rights reserved.`,
    cookiePreferences: 'Cookie Preferences',
    tags: {
      sdgs: '18 SDGS',
      agenda: 'AGENDA 2030',
      unga: 'UNGA WEEK',
    },
  },

  schedule: {
    eyebrow: 'OFFICIAL AGENDA · UN HEADQUARTERS NY',
    title: 'Program Schedule.',
    titleAccent: 'September 18, 2026.',
    subtitle:
      'The edition alternated keynotes, panels with audience Q&A, interviews and talks, focused on the 4 Pillars of the UN Global Compact - Brazil Network. Program as published in the official agenda.',
    periods: { all: 'Full Program', manha: 'Morning (9 AM - 1 PM)', tarde: 'Afternoon (1 PM - 6 PM)' },
    pillars: {
      'session-1': 'Movement 1 · Governance',
      'session-2': 'Movement 1 · Geopolitics',
      'session-3': 'Movement 2 · ESG Metrics',
      'session-4': 'Movement 2 · Anti-corruption & Integrity',
      'session-5': 'Executive Lunch',
      'session-6': 'Movement 2 · Water Management',
      'session-7': 'Movement 2 · AI & Algorithmic Ethics',
      'session-8': 'Movement 2 · Human Rights',
      'session-9': 'Movement 3 · Purpose & Value',
      'session-10': 'Movement 3 · Bioeconomy',
      'session-11': 'Movement 3 · Transparency',
      'session-12': 'Movement 3 · Vision for the Future',
      'session-13': 'Institutional Closing',
    },
  },

  speakers: {
    eyebrow: '2026 EDITION SPEAKERS · UN HQ NY',
    title: 'Speaker Lineup.',
    titleAccent: 'Global & National Leaders.',
    subtitle:
      'CEOs, diplomats and experts who took part in the 2026 program, presenting evidence and metrics of sustainable transformation.',
    brandLabel: 'SDGs IN BRAZIL',
  },

  pastLeaders: {
    eyebrow: 'LEGACY & TRACK RECORD AT THE UN',
    title: 'Who has joined SDGs in Brazil.',
    titleAccent: 'Leadership in New York.',
    subtitle:
      'Internationally prominent CEOs, board members, athletes, artists and diplomats who have led SDGs in Brazil panels in previous editions.',
    scrollHint: 'Scroll or drag sideways',
    fallbackQuote:
      'A highly influential figure in social and environmental engagement and leadership at UN Headquarters in New York.',
  },

  sessionModal: {
    closeLabel: 'Close modal',
    aboutSession: 'ABOUT THIS SESSION',
    speakersLabel: 'SPEAKERS',
    brand: 'SDGs IN BRAZIL 2026',
    venue: 'UN HQ NY',
  },

  venue: {
    eyebrow: '2026 EDITION VENUE · NEW YORK',
    title: 'United Nations Headquarters.',
    subtitle:
      'The 2026 edition was held at the official United Nations complex in Manhattan during the week of the 81st UN General Assembly.',
    mapTitle: 'United Nations Headquarters - Google Maps',
    mapCaption: '📍 UNITED NATIONS HEADQUARTERS · NY 10017',
    details: [
      { title: 'Address', detail: '405 E 42nd St\nNew York, NY 10017\nUnited States' },
      { title: 'Date & Time', detail: 'September 18, 2026\n10:00 AM to 8:30 PM (EDT)' },
      { title: 'Context', detail: 'Week of the 81st UN General Assembly\nThe Friday before UNGA-81' },
      { title: 'Organized by', detail: 'UN Global Compact - Brazil Network' },
    ],
  },

  legal: {
    termsOfUse: 'Terms of Use',
    privacyPolicy: 'Privacy Policy',
  },
};
