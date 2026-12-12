/* ============================================================
   AZAHAR — Maison de parfum
   Catalogue data. Everything the UI renders comes from here.
   ============================================================ */

const HOUSE = {
  name: "AZAHAR",
  tagline: "Maison de parfum · Casablanca",
  est: "Est. 2016",
  email: "atelier@azahar.ma",
  phone: "+212 5 22 00 16 24",
  address: "12 Rue Ibn Batouta, Quartier Gauthier, Casablanca 20060",
  hours: "Mon – Sat · 10:00 – 19:00",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Journal", href: "journal.html" },
    { label: "Contact", href: "contact.html" }
  ]
};

const COLLECTIONS = [
  {
    key: "fleurs",
    name: "Les Fleurs",
    kicker: "01",
    line: "Orange blossom, rose, jasmine — picked before the heat arrives.",
    copy: "The valley of the Oum Er-Rbia, distilled at dawn. White flowers that hold their green edge instead of turning sweet.",
    color: "#E7C9A8",
    tint: "#C98F5E"
  },
  {
    key: "bois",
    name: "Les Bois",
    kicker: "02",
    line: "Cedar, vetiver, oud — the smell of a room after the rain.",
    copy: "Atlas cedar planed by hand, vetiver roots washed and dried in the sun, a smoked oud used sparingly.",
    color: "#B9A98C",
    tint: "#6E5B43"
  },
  {
    key: "epices",
    name: "Les Épices",
    kicker: "03",
    line: "Saffron, amber, pink pepper — warmth with a sharp edge.",
    copy: "Saffron threads steeped for three weeks. Amber resin cut with pepper so it never sits still on the skin.",
    color: "#D9A26F",
    tint: "#A1522E"
  }
];

const PRODUCTS = [
  {
    id: "zahra",
    name: "Zahra",
    collection: "fleurs",
    concentration: "Eau de parfum",
    family: "White floral",
    price: 980,
    year: 2019,
    rating: 4.9,
    reviews: 214,
    badge: "Signature",
    mood: "A courtyard at 7 a.m.",
    sizes: [ { ml: 30, price: 620 }, { ml: 50, price: 980 }, { ml: 100, price: 1480 } ],
    notes: {
      top: ["Neroli", "Bitter orange", "Green almond"],
      heart: ["Orange blossom absolute", "Jasmine sambac", "Fig leaf"],
      base: ["White musk", "Cedar", "Benzoin"]
    },
    story: "Zahra began as a mistake. Our first distillation of orange blossom ran too long and picked up the green of the branch, not just the flower. We kept it. Six years later it is still the scent people recognise across a room.",
    intensity: { sillage: 3, longevity: 4, warmth: 2 },
    color: "#E9C79C",
    accent: "#B67A45",
    liquid: "#F2D9AE"
  },
  {
    id: "dar-el-bahr",
    name: "Dar el Bahr",
    collection: "bois",
    concentration: "Eau de parfum",
    family: "Woody aromatic",
    price: 1120,
    year: 2021,
    rating: 4.7,
    reviews: 148,
    badge: "",
    mood: "Salt on a wet stone.",
    sizes: [ { ml: 30, price: 700 }, { ml: 50, price: 1120 }, { ml: 100, price: 1650 } ],
    notes: {
      top: ["Sea salt", "Bergamot", "Juniper"],
      heart: ["Atlas cedar", "Rosemary", "Iris root"],
      base: ["Vetiver", "Ambergris accord", "Oakmoss"]
    },
    story: "Built around the smell of the seawall in Casablanca after a storm: salt, cold stone, and the cedar of the fishing crates stacked along the port.",
    intensity: { sillage: 3, longevity: 3, warmth: 1 },
    color: "#AFC0C2",
    accent: "#4E6E72",
    liquid: "#CBD9D8"
  },
  {
    id: "nuage-de-safran",
    name: "Nuage de Safran",
    collection: "epices",
    concentration: "Extrait de parfum",
    family: "Amber spicy",
    price: 1560,
    year: 2022,
    rating: 4.8,
    reviews: 96,
    badge: "Extrait",
    mood: "A market stall in the late afternoon.",
    sizes: [ { ml: 15, price: 780 }, { ml: 50, price: 1560 }, { ml: 100, price: 2380 } ],
    notes: {
      top: ["Saffron", "Pink pepper", "Cardamom"],
      heart: ["Rose de Mai", "Honey", "Immortelle"],
      base: ["Amber resin", "Sandalwood", "Tonka"]
    },
    story: "Saffron steeped for three weeks in a rose base until the whole vat turned the colour of old brass. One of the few perfumes in the house that is closer to a spice cabinet than a garden.",
    intensity: { sillage: 4, longevity: 5, warmth: 5 },
    color: "#D9A26F",
    accent: "#8F3F22",
    liquid: "#C4703A"
  },
  {
    id: "jardin-ferme",
    name: "Jardin Fermé",
    collection: "fleurs",
    concentration: "Eau de toilette",
    family: "Green floral",
    price: 760,
    year: 2020,
    rating: 4.5,
    reviews: 173,
    badge: "",
    mood: "A locked garden at noon.",
    sizes: [ { ml: 30, price: 480 }, { ml: 50, price: 760 }, { ml: 100, price: 1150 } ],
    notes: {
      top: ["Tomato leaf", "Grapefruit", "Petitgrain"],
      heart: ["Rose geranium", "Nasturtium", "Violet leaf"],
      base: ["Moss", "Hay", "Soft musk"]
    },
    story: "The greenest thing we make. Modelled on the walled gardens of the medina, where the plants are watered at noon and the air turns thick and leafy.",
    intensity: { sillage: 2, longevity: 3, warmth: 1 },
    color: "#B9C79B",
    accent: "#4F6136",
    liquid: "#C6D3A6"
  },
  {
    id: "oud-noir",
    name: "Oud Noir",
    collection: "bois",
    concentration: "Extrait de parfum",
    family: "Smoked wood",
    price: 2240,
    year: 2018,
    rating: 4.9,
    reviews: 71,
    badge: "Limited",
    mood: "A door closing in an empty house.",
    sizes: [ { ml: 15, price: 1180 }, { ml: 50, price: 2240 }, { ml: 100, price: 3400 } ],
    notes: {
      top: ["Birch tar", "Black pepper", "Bay leaf"],
      heart: ["Oud accord", "Leather", "Saffron"],
      base: ["Vetiver", "Castoreum accord", "Patchouli"]
    },
    story: "Two hundred bottles a year. The oud here is a reconstruction, not the real resin: we use a smoked wood base so the supply does not depend on a tree we cannot replace.",
    intensity: { sillage: 5, longevity: 5, warmth: 4 },
    color: "#8E7B6A",
    accent: "#2A241D",
    liquid: "#4A3B2C"
  },
  {
    id: "ambre-blanc",
    name: "Ambre Blanc",
    collection: "epices",
    concentration: "Eau de parfum",
    family: "Soft amber",
    price: 890,
    year: 2023,
    rating: 4.6,
    reviews: 132,
    badge: "New",
    mood: "Warm skin, clean linen.",
    sizes: [ { ml: 30, price: 560 }, { ml: 50, price: 890 }, { ml: 100, price: 1340 } ],
    notes: {
      top: ["Bitter almond", "Mandarin", "Clove"],
      heart: ["Labdanum", "Orange flower water", "Orris"],
      base: ["White amber", "Vanilla", "Cashmere wood"]
    },
    story: "An amber that refuses to be heavy. Built on orange flower water and orris so the resin reads as warmth rather than syrup.",
    intensity: { sillage: 3, longevity: 4, warmth: 4 },
    color: "#EFDFC4",
    accent: "#A88A5C",
    liquid: "#F0DDBB"
  },
  {
    id: "figuier",
    name: "Figuier Sauvage",
    collection: "fleurs",
    concentration: "Eau de parfum",
    family: "Fig & green",
    price: 840,
    year: 2021,
    rating: 4.6,
    reviews: 189,
    badge: "",
    mood: "A fig tree over a hot road.",
    sizes: [ { ml: 30, price: 540 }, { ml: 50, price: 840 }, { ml: 100, price: 1260 } ],
    notes: {
      top: ["Fig leaf", "Green mandarin", "Basil"],
      heart: ["Fig milk", "Coconut water", "Iris"],
      base: ["Cedar", "White musk", "Almond wood"]
    },
    story: "Picked from a roadside tree outside Essaouira where the fruit never ripens fully — all leaf, sap and dust, no jam.",
    intensity: { sillage: 3, longevity: 3, warmth: 2 },
    color: "#C4CFA6",
    accent: "#5C6B3E",
    liquid: "#D3DBB4"
  },
  {
    id: "rose-de-midi",
    name: "Rose de Midi",
    collection: "fleurs",
    concentration: "Eau de parfum",
    family: "Rose",
    price: 1050,
    year: 2017,
    rating: 4.7,
    reviews: 241,
    badge: "",
    mood: "Cut roses in a warm room.",
    sizes: [ { ml: 30, price: 660 }, { ml: 50, price: 1050 }, { ml: 100, price: 1560 } ],
    notes: {
      top: ["Pink pepper", "Raspberry leaf", "Lemon"],
      heart: ["Rose de Mai", "Peony", "Geranium"],
      base: ["Musk", "Sandalwood", "Honey"]
    },
    story: "The house rose, made three ways: an absolute for depth, a distillation for lift, and a small amount of rose oxide for the metallic edge of a stem cut with a knife.",
    intensity: { sillage: 4, longevity: 4, warmth: 3 },
    color: "#E6B9B4",
    accent: "#9E4A48",
    liquid: "#E9B7AE"
  },
  {
    id: "cedre-brut",
    name: "Cèdre Brut",
    collection: "bois",
    concentration: "Eau de parfum",
    family: "Dry cedar",
    price: 960,
    year: 2019,
    rating: 4.4,
    reviews: 88,
    badge: "",
    mood: "A workshop with the window open.",
    sizes: [ { ml: 30, price: 600 }, { ml: 50, price: 960 }, { ml: 100, price: 1420 } ],
    notes: {
      top: ["Cypress", "Grapefruit peel", "Elemi"],
      heart: ["Atlas cedar", "Pencil shaving", "Clary sage"],
      base: ["Vetiver", "Guaiac wood", "Dry amber"]
    },
    story: "Cedar from a cooperative in Azrou, bought by the plank. It smells like a pencil sharpener and a cold workshop, and that is the whole idea.",
    intensity: { sillage: 2, longevity: 4, warmth: 2 },
    color: "#C9B08C",
    accent: "#6B5232",
    liquid: "#D8C29E"
  },
  {
    id: "sel-et-fumee",
    name: "Sel et Fumée",
    collection: "bois",
    concentration: "Eau de parfum",
    family: "Smoke & salt",
    price: 1180,
    year: 2024,
    rating: 4.5,
    reviews: 54,
    badge: "New",
    mood: "Charcoal and sea air.",
    sizes: [ { ml: 30, price: 740 }, { ml: 50, price: 1180 }, { ml: 100, price: 1740 } ],
    notes: {
      top: ["Sea salt", "Smoked cardamom", "Lime peel"],
      heart: ["Guaiac wood", "Incense", "Dry fig"],
      base: ["Ambergris accord", "Vetiver", "Ash"]
    },
    story: "A perfume built on the smell of a grill on the beach at the end of the day: charcoal, salt, and a little lime squeezed over the fish.",
    intensity: { sillage: 4, longevity: 4, warmth: 3 },
    color: "#B3A99A",
    accent: "#3F3A33",
    liquid: "#8E8578"
  },
  {
    id: "musc-blanc",
    name: "Musc Blanc",
    collection: "epices",
    concentration: "Eau de parfum",
    family: "Soft musk",
    price: 720,
    year: 2022,
    rating: 4.3,
    reviews: 167,
    badge: "",
    mood: "Clean cotton, warm skin.",
    sizes: [ { ml: 30, price: 460 }, { ml: 50, price: 720 }, { ml: 100, price: 1080 } ],
    notes: {
      top: ["Pear", "Aldehydes", "Neroli"],
      heart: ["White musk", "Iris", "Lily"],
      base: ["Cashmeran", "Sandalwood", "Vanilla"]
    },
    story: "The quiet one. Made to be worn under something else, or alone on days when nothing else fits.",
    intensity: { sillage: 2, longevity: 3, warmth: 2 },
    color: "#EDE6DA",
    accent: "#9C9384",
    liquid: "#F3EDE2"
  },
  {
    id: "poivre-rose",
    name: "Poivre Rose",
    collection: "epices",
    concentration: "Eau de toilette",
    family: "Peppery floral",
    price: 690,
    year: 2020,
    rating: 4.2,
    reviews: 109,
    badge: "",
    mood: "Sharp, bright, a little rude.",
    sizes: [ { ml: 30, price: 440 }, { ml: 50, price: 690 }, { ml: 100, price: 1020 } ],
    notes: {
      top: ["Pink pepper", "Grapefruit", "Rhubarb"],
      heart: ["Rose", "Peony", "Clove"],
      base: ["Vetiver", "Musk", "Cedar"]
    },
    story: "Pepper held at the front for the whole first hour, then a rose underneath. Our most worn perfume in summer.",
    intensity: { sillage: 3, longevity: 2, warmth: 2 },
    color: "#E3B0A6",
    accent: "#A84F45",
    liquid: "#EBB9AC"
  }
];

const JOURNAL = [
  {
    slug: "harvest",
    title: "Three weeks in the orange groves",
    kicker: "Field notes",
    date: "2026-04-18",
    read: "6 min",
    excerpt: "The blossom opens for eleven days. Everything the house does in spring is decided by those eleven days.",
    body: [
      "The orange trees in the Oum Er-Rbia valley flower for about eleven days, and the window moves each year by a week in either direction. We rent the same three hectares every season and pay a premium for the right to pick at dawn, before the heat lifts the oil off the petal.",
      "Picking starts at five. By eight the baskets are full and the temperature has already changed the smell: what was green and sharp at five reads sweet and slightly soapy by nine. The distillery is nine kilometres away and the petals have to be in the still within two hours or the top notes go flat.",
      "This is why the spring production is small and why we cannot simply order more. A year with a hot March gives us a louder, more orange-blossom-forward absolute. A cool, wet March gives something greener, closer to the leaf. We do not correct for it. The perfumes are built around whatever the season gives us, which is either a limitation or the whole point, depending on the day.",
      "In 2026 the harvest ran late. The first distillate came in on the nineteenth of April, two days after the rains stopped, and it is the greenest we have had since the house opened."
    ],
    image: "blossom"
  },
  {
    slug: "cedar",
    title: "Why we buy cedar by the plank",
    kicker: "Materials",
    date: "2026-02-02",
    read: "4 min",
    excerpt: "A cooperative in Azrou cuts Atlas cedar to order. The difference between the oil and the wood is the difference between a photograph and a room.",
    body: [
      "Most cedar in perfumery arrives as a drum of oil with a certificate. Ours arrives as planks, stacked in the back of a van, smelling of sawdust and cold air.",
      "The cooperative in Azrou works with wood that has been felled under permit and left to dry for two years. We take offcuts and plane them ourselves for the tincture, and the oil we buy separately from the same batch, so the two materials at least come from the same forest.",
      "The point is not purity. It is that a tincture of the actual wood carries a resinous, slightly sour facet that a distilled oil does not, and that facet is what makes Cèdre Brut smell like a workshop instead of a candle.",
      "It is also slower and more expensive, and it means we cannot scale a perfume on demand. We have made our peace with that."
    ],
    image: "wood"
  },
  {
    slug: "wearing",
    title: "How to wear a perfume you cannot smell anymore",
    kicker: "Notes from the atelier",
    date: "2025-11-09",
    read: "3 min",
    excerpt: "Anosmia to your own perfume is normal, not a sign the perfume has failed.",
    body: [
      "Almost everyone who wears the same perfume daily stops smelling it within a few weeks. The receptors adapt. The perfume has not weakened; your nose has simply filed it as background.",
      "The usual advice is to spray more, which is how people end up wearing three times the intended dose to a dinner. We suggest the opposite: spray once, in the same place, and then leave it alone for a month. Ask one person you trust whether they can still smell it at conversation distance. That is your real measurement.",
      "If you want to smell your own perfume again, put it on the back of your hand rather than your neck, and smell it in cold air, outdoors, after twenty minutes. Cold reduces the noise from your own skin and lets the structure come back.",
      "And if a perfume has genuinely gone flat, check the bottle before blaming your nose. Light and heat are the two things that kill a fragrance, and a bottle kept on a sunny shelf for two summers will taste different."
    ],
    image: "bottle"
  },
  {
    slug: "oud",
    title: "On not using real oud",
    kicker: "Materials",
    date: "2025-08-27",
    read: "5 min",
    excerpt: "Wild agarwood is a conservation problem. Oud Noir is a reconstruction, and we say so on the box.",
    body: [
      "Real oud comes from agarwood, and agarwood comes from trees that take decades to form the resin and are now threatened across their range. The trade is heavily regulated and, in the volumes the fragrance industry would like, simply not sustainable.",
      "Oud Noir uses a reconstruction: a smoked wood base with a leather facet and a small amount of a certified plantation oud for texture. It is not the same material and we do not pretend otherwise. The box says so, the website says so, and the price reflects it.",
      "What we lose is some of the animalic depth that real oud has. What we keep is a perfume that can be made next year, and the year after that, without a tree paying for it."
    ],
    image: "smoke"
  },
  {
    slug: "boutique",
    title: "The boutique on Rue Ibn Batouta",
    kicker: "House",
    date: "2025-06-14",
    read: "3 min",
    excerpt: "One room, twelve perfumes, no music. Come and smell things slowly.",
    body: [
      "The boutique is one room with a stone floor and a long table. There is no music and no sales script. You can sit down, and someone will bring you coffee, and you can smell twelve things in whatever order you like.",
      "We keep the whole range out on the table rather than behind glass. The point of a perfume house is that you can smell everything, including the things you will not buy.",
      "We are open Monday to Saturday, ten until seven, and we close on the first week of August when the atelier does its annual maintenance."
    ],
    image: "room"
  },
  {
    slug: "samples",
    title: "How the sample programme works",
    kicker: "Service",
    date: "2025-03-30",
    read: "2 min",
    excerpt: "Five samples, posted anywhere in Morocco, refunded against your first bottle.",
    body: [
      "Choosing a perfume from a description is close to impossible, so we send samples. Any five 2 ml vials, posted for 90 MAD anywhere in Morocco, and the cost comes off your first full bottle.",
      "Ask for the ones you are curious about, not the ones you think you should like. Half of what people buy from us is the perfume they ordered as a free extra.",
      "Samples are filled in the atelier on Tuesdays and posted the same week."
    ],
    image: "vials"
  }
];

const PRESS = [
  "“Zahra is the rare orange blossom that smells like a branch, not a cake.” — Nose Quarterly",
  "“A house that would rather make less and say so.” — L'Officine",
  "“Oud Noir is a reconstruction, and it is better for it.” — Matières",
  "“The most interesting perfume label in North Africa right now.” — Revue Senteur"
];
