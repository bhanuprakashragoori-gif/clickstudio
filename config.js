// ============================================================
// Click Photo Studio — Studio Configuration
// Update your exact Instagram ID, WhatsApp number, link, and
// Tanuku street address here. Everything on the website
// reads directly from this configuration.
// ============================================================

window.STUDIO_CONFIG = {
  name: "Click Photo Studio",
  tagline: "Timeless Portraits & Event Stories in Tanuku",
  city: "Tanuku",
  state: "Andhra Pradesh",
  pin: "534211",

  // Replace with your exact shop street address in Tanuku
  addressLine1: "Near Main Road, Rashtrapati Road Junction",
  addressLine2: "Tanuku, West Godavari District, Andhra Pradesh 534211",
  hours: "Open Daily · 9:00 AM – 9:00 PM",

  // Replace with your exact WhatsApp number (digits only for wa.me link, plus display format)
  whatsappDigits: "919949994663",
  whatsappDisplay: "+91 99499 94663",

  // Replace with your exact Instagram ID (without or with @)
  instagramHandle: "@click_studio_tanuku",
  instagramUrl: "https://www.instagram.com/click_studio_tanuku/",

  // Your public website / booking share link (defaults to current page URL if left empty)
  websiteLink: "",

  // Tanuku Google Maps link & coordinates
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Tanuku+Andhra+Pradesh+534211",
  mapsEmbedQuery: "Tanuku, Andhra Pradesh 534211",

  // Email (optional)
  email: "srinudigitalstan@gmail.com",

  // Event Types available to order
  eventTypes: [
    {
      id: "wedding",
      title: "Wedding & Muhurtham",
      badge: "Most Popular",
      image: "assets/event-wedding.jpg",
      shortDesc: "Traditional rituals, candid emotions, 4K cinematic wedding film & drone coverage.",
      deliverables: "Traditional + Candid Photo & Video · Drone · Luxury Photo Book",
      packages: {
        Essential: "Full-day traditional photo & HD video coverage + 40-sheet album",
        Signature: "Candid + Traditional photo & 4K film + Drone + Pre-wedding shoot",
        Royal: "3-day full wedding team + Cinema teaser + 2 luxury albums + LED wall"
      }
    },
    {
      id: "prewedding",
      title: "Pre-Wedding & Engagement",
      badge: "Couple Favorite",
      image: "assets/event-wedding.jpg",
      shortDesc: "Golden-hour outdoor sessions, ring ceremony portraits & social-ready highlight reels.",
      deliverables: "Edited High-Res Gallery · Instagram Reel · Couple Portraits",
      packages: {
        Essential: "Half-day outdoor or studio shoot + 35 edited portraits",
        Signature: "Full-day outdoor couple shoot + Cinematic teaser reel + 60 edits",
        Royal: "Destination shoot + 2 outfits + Cinema film + Framed wall canvas"
      }
    },
    {
      id: "birthday",
      title: "Birthday & Milestone",
      badge: "Family & Kids",
      image: "assets/event-birthday.jpg",
      shortDesc: "1st birthdays, cake smash, milestone celebrations & joyful candid family memories.",
      deliverables: "Candid Coverage · Family Group Portraits · Express Delivery",
      packages: {
        Essential: "3-hour event photography + all edited digital photos",
        Signature: "Full event photo + highlight video reel + 25-sheet album",
        Royal: "Studio cake-smash session + evening party photo & 4K video"
      }
    },
    {
      id: "maternity",
      title: "Maternity & Baby Shoot",
      badge: "Studio Special",
      image: "assets/hero-studio.jpg",
      shortDesc: "Soft-lit studio setups with gentle pastel backdrops, cozy props & newborn portraits.",
      deliverables: "Private AC Studio · Softbox Lighting · Custom Retouching",
      packages: {
        Essential: "1-hour studio session · 2 setups · 20 retouched portraits",
        Signature: "2-hour studio + outdoor session · 3 setups · 40 portraits + prints",
        Royal: "Maternity + Newborn combo package with heirloom album"
      }
    },
    {
      id: "traditional",
      title: "Half-Saree & Ceremonies",
      badge: "Cultural",
      image: "assets/event-wedding.jpg",
      shortDesc: "Langa Voni, Dhoti ceremony, Naming ceremony & Gruhapravesam covered with warmth.",
      deliverables: "Traditional Coverage · Family Portraits · Quick Cloud Gallery",
      packages: {
        Essential: "Ceremony photography + 120 edited photos + online gallery",
        Signature: "Photo + Traditional Video + Highlight Reel + 30-sheet album",
        Royal: "Candid + Traditional Photo & 4K Video + Drone + Gift Prints"
      }
    },
    {
      id: "studio-prints",
      title: "Portraits, Corporate & Prints",
      badge: "Same-Day Studio",
      image: "assets/hero-studio.jpg",
      shortDesc: "Instant passport/visa photos, LinkedIn headshots, corporate events & custom framing.",
      deliverables: "Walk-in Studio · Custom Frames · High-Gloss & Matte Prints",
      packages: {
        Essential: "Instant studio portraits / passport prints in 15 minutes",
        Signature: "Corporate or shop inauguration coverage + edited press kit",
        Royal: "Full-day conference / business event photo & highlight video"
      }
    }
  ]
};
