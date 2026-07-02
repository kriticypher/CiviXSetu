// Initial list of areas/neighborhoods in the city
export const initialLocations = [
  "Green Valley Central",
  "Skyline Plaza",
  "Riverside Heights",
  "Old Town",
  "Industrial East"
];

// Initial preloaded issues reported by citizens
export const initialIssues = [
  {
    id: 1,
    title: "Major Pothole on Market Street",
    category: "Potholes",
    description: "A large pothole has formed in the middle of Market Street, near the subway entrance. It causes cars to swerve suddenly and is dangerous for cyclists.",
    location: "Industrial East",
    priority: "Urgent",
    status: "Pending",
    date: "2026-06-27"
  },
  {
    id: 2,
    title: "Illegal Garbage Dumping behind Community Hall",
    category: "Garbage",
    description: "Several bags of household waste and broken furniture have been dumped in the alleyway. Stray dogs are scattering the garbage around.",
    location: "Industrial East",
    priority: "Urgent",
    status: "Pending",
    date: "2026-06-28"
  },
  {
    id: 3,
    title: "Broken Streetlight on 5th Avenue",
    category: "Streetlights",
    description: "The streetlight opposite the pharmacy has been dark for three nights. The street is completely unlit, creating a safety concern for pedestrians.",
    location: "Skyline Plaza",
    priority: "Standard",
    status: "Pending",
    date: "2026-06-25"
  },
  {
    id: 4,
    title: "Water Main Leakage near Central Park entrance",
    category: "Water Leakage",
    description: "Clean water is bubbling up from the pavement and flooding the bicycle lane. It has been running continuously for 24 hours.",
    location: "Green Valley Central",
    priority: "Standard",
    status: "Resolved",
    date: "2026-06-24"
  },
  {
    id: 5,
    title: "Flickering Lights in Heritage Walkway",
    category: "Streetlights",
    description: "The heritage-style lampposts are flickering constantly, which is highly disruptive and makes walking here uncomfortable.",
    location: "Old Town",
    priority: "Standard",
    status: "Pending",
    date: "2026-06-26"
  },
  {
    id: 6,
    title: "Cleaned Overflowing Dustbin in Riverfront Walk",
    category: "Garbage",
    description: "The public wastebin near the boating club was overflowing with plastic bottles. Thanks to the city crew for clearing this up!",
    location: "Riverside Heights",
    priority: "Standard",
    status: "Resolved",
    date: "2026-06-23"
  }
];

// Initial user cleanliness ratings for different areas
export const initialRatings = [
  // Green Valley Central (High average rating)
  { id: 101, location: "Green Valley Central", rating: 5, comment: "Pristine parks and clean footpaths.", date: "2026-06-25" },
  { id: 102, location: "Green Valley Central", rating: 5, comment: "Superb maintenance, waste collection is highly punctual.", date: "2026-06-26" },
  { id: 103, location: "Green Valley Central", rating: 4, comment: "Very good cleanliness, just a few dry leaves in autumn.", date: "2026-06-27" },

  // Riverside Heights (Good average rating)
  { id: 104, location: "Riverside Heights", rating: 4, comment: "Clean river walk, bins are emptied regularly.", date: "2026-06-24" },
  { id: 105, location: "Riverside Heights", rating: 5, comment: "Excellent community drive last weekend kept the area spotless.", date: "2026-06-25" },
  { id: 106, location: "Riverside Heights", rating: 4, comment: "Generally tidy, occasionally minor littering near the docks.", date: "2026-06-26" },

  // Skyline Plaza (Moderate average rating)
  { id: 107, location: "Skyline Plaza", rating: 4, comment: "Decent cleanliness around commercial towers.", date: "2026-06-23" },
  { id: 108, location: "Skyline Plaza", rating: 3, comment: "Heavy foot traffic leads to littered wrappers in evening hours.", date: "2026-06-25" },
  { id: 109, location: "Skyline Plaza", rating: 4, comment: "Maintenance crews are active, keeps it tolerable.", date: "2026-06-26" },

  // Old Town (Moderate average rating)
  { id: 110, location: "Old Town", rating: 3, comment: "Narrow lanes are clean, but drainage needs better upkeep.", date: "2026-06-22" },
  { id: 111, location: "Old Town", rating: 3, comment: "Tourist spots are swept, but residential corners are neglected.", date: "2026-06-24" },
  { id: 112, location: "Old Town", rating: 4, comment: "Good overall hygiene in main squares.", date: "2026-06-25" },

  // Industrial East (Low average rating)
  { id: 113, location: "Industrial East", rating: 2, comment: "Too much dust and garbage dumps near warehouse roads.", date: "2026-06-24" },
  { id: 114, location: "Industrial East", rating: 1, comment: "Potholes are filled with dirty water. Extremely unhygienic.", date: "2026-06-26" },
  { id: 115, location: "Industrial East", rating: 2, comment: "Industrial soot and debris are rarely swept.", date: "2026-06-27" }
];
