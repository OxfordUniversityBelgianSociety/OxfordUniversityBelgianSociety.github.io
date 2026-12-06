export const SOCIETY_DATA = {
  society: {
    name: "Oxford University Belgian Society",
    shortName: "OUBS",
    motto: "L'union fait la force • Eendracht maakt macht • Einigkeit macht stark",
    tagline: "The home away from home for Belgian students and friends of Belgium in Oxford.",
    description: "Founded to celebrate Belgian culture, foster lifelong friendships, and create a vibrant intellectual and social network across the University of Oxford and beyond.",
    links: {
      instagram: "https://www.instagram.com/oubelgiansociety/",
      linkedin: "https://www.linkedin.com/company/oxford-university-belgian-society-oubs/posts/?feedView=all",
      linktree: "https://linktr.ee/BelgianSoc",
      facebook: "https://www.facebook.com/OxfordUniversityBelgianSociety",
      membershipForm: "https://forms.gle/iZ2e2Smc4imA6eUN6",
      emailList: "http://eepurl.com/ia0XYn",
      banquetForm: "https://forms.gle/p3XXgRgjtb94bK8W8",
      contactEmail: "oubelgiansociety@gmail.com"
    },
    stats: [
      { label: "Active Members", value: "180+" },
      { label: "Colleges Represented", value: "38+" },
      { label: "Terms of Events", value: "3 / Year" },
      { label: "Sister Societies", value: "CUBS & LUBS" }
    ]
  },

  membership: {
    lead: "The membership is only £20 for a year and £35 for a lifetime for current students, staff, and alumni.",
    annualPrice: "£20",
    lifePrice: "£35"
  },

  termCard: {
    title: "OUBS Term Card",
    term: "Hilary Term 2027",
    statusBadge: "Coming Soon",
    description: "Our full Hilary Term 2027 term card will be available soon. Save the dates below in the meantime.",
    imageUrl: null,
    placeholder: {
      badge: "HT 27",
      title: "Hilary Term 2027 Term Card — Coming Soon",
      description: "More socials, tastings, and formal events for Hilary Term 2027 will be announced shortly. Follow us on Instagram or join our mailing list to be the first to know."
    },
    events: [
      {
        id: "leuven-christmas-market-2026-12-19",
        badge: "OUBS · CUBS · LUBS",
        title: "Christmas Market of Leuven",
        date: "2026-12-19",
        start: "2026-12-19T15:00:00+01:00",
        end: "2026-12-19T22:00:00+01:00",
        timeZone: "Europe/Brussels",
        location: "Leuven Train Station & Christmas Market, Leuven, Belgium",
        desc: "Leuven · From 3:00 pm · Christmas market & pub crawl (members & alumni)",
        description: "OUBS, CUBS, and LUBS invite current members and alumni to the Christmas Market of Leuven on Saturday 19 December. Meet at 3:00 pm at Leuven train station or 3:20 pm at the Christmas market, followed by pub hopping from ~5:00 pm onwards. RSVP: https://forms.gle/uNfyNFhZjreQY6r47",
        intro: "OUBS, CUBS, and LUBS are delighted to invite you to join us on 19 December for the Christmas Market of Leuven.",
        schedule: [
          { time: "3:00 pm", detail: "Meet at Leuven Train Station" },
          { time: "3:20 pm", detail: "Or join us directly at the Christmas Market" },
          { time: "From ~5:00 pm", detail: "Pub hopping around Leuven" }
        ],
        alumniNote: "Also a great moment for alumni to reconnect with the Belgian society once more. Please fill in the short form so we know how many alumni and current members to expect.",
        rsvpUrl: "https://forms.gle/uNfyNFhZjreQY6r47",
        rsvpLabel: "RSVP Form"
      },
      {
        id: "embassy-reception-2027-01-18",
        title: "Embassy Reception",
        date: "2027-01-18",
        desc: "London · Details to follow"
      }
    ]
  },

  previousTermCards: [
    {
      id: "michaelmas-2026",
      term: "Michaelmas Term 2026",
      description: "Good company, Belgian favourites, and a trip to London. Here's what's on this Michaelmas.",
      events: [
        {
          id: "welcome-drinks-2026-10-15",
          title: "Welcome Drinks",
          date: "2026-10-15",
          start: "2026-10-15T19:00:00+01:00",
          end: "2026-10-15T22:30:00+01:00",
          location: "The Crown Pub, 59a Cornmarket Street, Oxford, OX1 3HB",
          description: "Welcome (back) to Oxford! Meet this year's committee and fellow Belgians and friends of Belgium for casual welcome drinks at The Crown Pub.",
          desc: "Thursday 15 October 2026, 7pm · The Crown Pub, 59a Cornmarket Street, Oxford, OX1 3HB. Meet this year's committee and fellow Belgians and friends of Belgium.",
          icon: "🍻"
        },
        {
          id: "european-drinks-2026-10-29",
          title: "European Drinks",
          date: "2026-10-29",
          start: "2026-10-29T20:00:00+00:00",
          end: "2026-10-29T23:00:00+00:00",
          location: "Kings Arms",
          description: "Join us for European Drinks at Kings Arms, 8pm–11pm.",
          desc: "Kings Arms · 8pm–11pm",
          icon: "🍻"
        },
        {
          id: "london-meetup-2026-11-07",
          title: "London Meetup",
          date: "2026-11-07"
        },
        {
          id: "beer-tasting-2026-11-13",
          title: "Beer Tasting",
          date: "2026-11-13",
          start: "2026-11-13T20:00:00+00:00",
          end: "2026-11-13T22:30:00+00:00",
          location: "JCR Dining Room, Magdalen College",
          description: "Tickets are £16.50 for members and £19.50 for non-members.",
          desc: "JCR Dining Room, Magdalen College · 8pm · £16.50 members / £19.50 non-members"
        },
        {
          id: "european-night-2026-12-01",
          title: "European Night",
          date: "2026-12-01",
          start: "2026-12-01T18:30:00+00:00",
          end: "2026-12-02T00:00:00+00:00",
          location: "The Isis Farmhouse, Oxford OX4 4EL",
          description: "Dress code is black tie.",
          desc: "The Isis Farmhouse · 6:30pm–midnight · Black tie",
          ticketUrl: "https://fixr.co/event/european-night-mt-26-tickets-855604759"
        }
      ]
    }
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Annual Black Tie Banquet",
      category: "Banquets",
      term: "Hilary Term",
      caption: "Our signature annual dinner in the candlelit dining hall with Belgian Grand Cru beers and alumni.",
      imageUrl: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-2",
      title: "Artisanal Trappist Beer Tasting",
      category: "Tastings",
      term: "Hilary Term",
      caption: "Masterclass exploring Chimay, Orval, Westmalle, and authentic Belgian cheeses with guided notes.",
      imageUrl: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-3",
      title: "Fresh Liège Waffle Garden Picnic",
      category: "Socials",
      term: "Trinity Term",
      caption: "Sunny afternoon in University Parks enjoying freshly baked pearl sugar waffles and fruit lambics.",
      imageUrl: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-4",
      title: "The Great Belgian Chocolate Tasting",
      category: "Tastings",
      term: "Hilary Term",
      caption: "Sampling single-origin artisanal pralines and chocolates from Brussels and Antwerp.",
      imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-5",
      title: "Tri-Society Excursion to London",
      category: "Inter-Varsity",
      term: "Michaelmas Term",
      caption: "Oxford, Cambridge (CUBS), and London (LUBS) Belgian societies joining together for our annual meetup.",
      imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-6",
      title: "Freshers Welcome & Pub Night",
      category: "Socials",
      term: "Michaelmas Term",
      caption: "Welcoming incoming undergraduate and graduate Belgian students to Oxford over classic Belgian drinks.",
      imageUrl: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80"
    }
  ],

  committee: [
    {
      id: "c-anna",
      name: "Anna De Vilder",
      role: "Co-President",
      college: "Magdalen College",
      degree: "PPE",
      email: "oubelgiansociety@gmail.com"
    },
    {
      id: "c-miranda",
      name: "Miranda Forbes",
      role: "Co-President",
      college: "Wadham College",
      degree: "History and Economics",
      email: "oubelgiansociety@gmail.com"
    },
    {
      id: "c-loic",
      name: "Loïc Dewitte",
      role: "Committee Member",
      college: "Reuben College",
      degree: "DPhil Engineering",
      email: "oubelgiansociety@gmail.com"
    },
    {
      id: "c-lauren",
      name: "Lauren Dogaer",
      role: "Committee Member",
      college: "University College",
      degree: "Egyptology Research Fellow",
      email: "oubelgiansociety@gmail.com"
    },
    {
      id: "c-christophe",
      name: "Christophe Muller",
      role: "Committee Member",
      college: "Jesus College",
      degree: "DPhil Machine Learning",
      email: "oubelgiansociety@gmail.com",
      website: "https://christophemuller.github.io/"
    }
  ]
};
