export const client = {
  // Business Details
  name: "Kyles Gardens",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Milton Keynes.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07508 380243",
  email: "",
  website: "",

  // Location
  address: "Milton Keynes",
  city: "Milton Keynes",
  county: "",
  postcode: "",
  basedIn: "Milton Keynes",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Sarah Houghton", rating: 5, text: "Wonderfully quick and easy booking system and good communication. Kyle worked hard and did a great job tidying up our garden in readiness for winter. Will definitely be booking again and recommending to family and friends. Thank you! ", date: "4 months ago" },
    { name: "Arjun Jassal", rating: 5, text: "New Very professional and good prices. Easy to book and was a hassle free experience. 10/10 would recommend ", date: "2 weeks ago" },
    { name: "Vijay Chouhan", rating: 5, text: "Kyle was excellent in our garden. He did a fantastic job with the hedge, and the lawn and general tidy-up making everything look so much better. I'd definitely recommend him. ", date: "7 months ago" },
    { name: "Nicola Ready", rating: 5, text: "Really pleased with the quality of Kyle’s work. Great communication, great price - informative and helpful advice given for after care. Have rebooked for future work and am already recommending him to others! ", date: "7 months ago" },
    { name: "Jeannette Davies", rating: 5, text: "Very satisfied with Kyle’s work. Will continue with this service. Will also recommend him to friends and family. ", date: "3 years ago" },
    { name: "Danielle Balana", rating: 5, text: "Kyle did a fantastic job for the 2 jobs we booked him in for. Grass was cut nicely and overgrown bushes trimmed down. Thank you Kyle! ", date: "6 months ago" },
    { name: "A D", rating: 5, text: "Fast and prompt service, great work. Will use again 100%. Great rates, not a rip off like other companies. ", date: "5 months ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Kyles Gardens | Landscaper in Milton Keynes",
    description: "Professional landscaper in Milton Keynes. 5.0-star rated on Google. Call for a free quote.",
  },
};
