// Mock data. Put photos at public/images/destinations/<slug>.jpg (a gradient shows until you do).
export const ORIGIN = "BOM"; // departure code shown on every ticket

export const DESTINATIONS = [
  {
    slug: "bali", name: "Bali", country: "Indonesia", code: "DPS",
    tagline: "Terraces, temples and slow sunsets",
    season: "Apr – Oct", duration: "5–7 days",
    info: "Wake to rice terraces in Ubud, spend afternoons on quiet southern beaches and end days at a clifftop temple as the sun drops.",
    highlights: ["Ubud terraces", "Uluwatu sunsets", "Villa stays"],
  },
  {
    slug: "ladakh", name: "Ladakh", country: "India", code: "IXL",
    tagline: "High passes under enormous skies",
    season: "May – Sep", duration: "6–8 days",
    info: "Monastery villages, turquoise lakes and mountain roads, paced carefully so your body has time to adjust to the altitude.",
    highlights: ["Pangong Lake", "Nubra Valley", "Monasteries"],
  },
  {
    slug: "rajasthan", name: "Rajasthan", country: "India", code: "JAI",
    tagline: "Forts, palaces and lantern-lit bazaars",
    season: "Oct – Mar", duration: "7–9 days",
    info: "Three royal cities, each with its own colour, stitched together by a private driver and heritage hotels worth lingering in.",
    highlights: ["Amber Fort", "Lake Pichola", "Blue city"],
  },
  {
    slug: "maldives", name: "Maldives", country: "Maldives", code: "MLE",
    tagline: "Glass-clear water and nothing to do",
    season: "Nov – Apr", duration: "4–6 days",
    info: "An overwater villa, a house reef at your doorstep and a schedule left deliberately empty.",
    highlights: ["Overwater villa", "Reef snorkel", "Sandbank picnic"],
  },
  {
    slug: "kerala", name: "Kerala", country: "India", code: "COK",
    tagline: "Tea hills and green backwaters",
    season: "Sep – Mar", duration: "5–7 days",
    info: "Cool mornings in Munnar, a private houseboat through Alleppey's canals and an old spice quarter in Kochi.",
    highlights: ["Houseboat night", "Tea estates", "Kochi food trail"],
  },
  {
    slug: "thailand", name: "Thailand", country: "Thailand", code: "BKK",
    tagline: "Street food, islands and gentle chaos",
    season: "Nov – Mar", duration: "7–10 days",
    info: "Temples and night markets in Bangkok, then a slow drift south to limestone islands and warm, calm water.",
    highlights: ["Night markets", "Island hopping", "Cooking class"],
  },
  {
    slug: "goa", name: "Goa", country: "India", code: "GOI",
    tagline: "Susegad, sea and Portuguese lanes",
    season: "Nov – Feb", duration: "3–5 days",
    info: "Quiet beaches in the south, painted houses in Fontainhas and long lunches that turn into evenings.",
    highlights: ["South beaches", "Old Goa", "Seafood shacks"],
  },
  {
    slug: "kashmir", name: "Kashmir", country: "India", code: "SXR",
    tagline: "Shikaras, saffron and snow-lined valleys",
    season: "Mar – Oct", duration: "5–7 days",
    info: "Dal Lake at dawn, the meadows of Gulmarg and Pahalgam, and a houseboat stay that sets the pace for the whole trip.",
    highlights: ["Dal Lake", "Gulmarg", "Houseboat stay"],
  },
];