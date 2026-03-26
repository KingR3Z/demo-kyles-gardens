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
    { name: "Louie Aloys", rating: 5, text: "Great service, good job", date: "a week ago", badge: "Local Guide" },
    { name: "Arjun Jassal", rating: 5, text: "Very professional and good prices. Easy to book and was a hassle free experience. 10/10 would recommend", date: "2 weeks ago" },
    { name: "Khyati Babaria", rating: 5, text: "Very punctual and professional service. He cleaned my garden at very short notice, even in bad weather", date: "a month ago" },
    { name: "Alan Streluk", rating: 5, text: "Kyle was both punctual and professional.  He made a great job of cutting my hedge as well as cleaning up and removing the cuttings. I can thoroughly recommend him and his services...", date: "a month ago", badge: "Local Guide" },
    { name: "Vivienne", rating: 5, text: "Kyle has done a thorough job on my garden after it was neglected by my ex for over a year. He got it sale ready in less than a day. Thank you so much. Great communication and price!!!", date: "a month ago" },
    { name: "Sarah Houghton", rating: 5, text: "Wonderfully quick and easy booking system and good communication. Kyle worked hard and did a great job tidying up our garden in readiness for winter. Will definitely be booking again and recommending to family and friends. Thank you!", date: "4 months ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Kyles Gardens | Landscaper in Milton Keynes",
    description: "Professional landscaper in Milton Keynes. 5.0-star rated on Google. Call for a free quote.",
  },
};
