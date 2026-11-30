export const navigation = [
  ["Destinations", "/destinations"],
  ["Curated Tours", "/tours"],
  ["SDF & Cost Estimator", "/trip-estimator"],
  ["Spirit of Kora", "/spirit-of-kora"],
  ["Travel Guide", "/travel-guide"],
];

export const journeyStyles = [
  ["culture", "Cultural & Heritage"],
  ["pilgrimage", "Sacred Kora & Pilgrimage"],
  ["trek", "Himalayan Treks"],
  ["festival", "Festival Specials"],
];

export const seasons = [
  ["spring", "Spring"], ["summer", "Summer"], ["autumn", "Autumn"], ["winter", "Winter"],
];

export const destinations = [
  {
    id: "paro", name: "Paro Valley", image: "paro", alt: "Paro Taktsang on a forested cliff",
    label: "Gateway to the Tiger’s Nest",
    description: "Follow forest trails to Paro Taktsang and explore a valley of old temples, farmhouses, and terraced fields.",
    highlights: ["Paro Taktsang", "Kyichu Lhakhang", "Rinpung Dzong", "National Museum"],
    bestTime: "Spring and autumn",
  },
  {
    id: "thimphu", name: "Thimphu", image: "thimphu", alt: "National Memorial Chorten in Thimphu",
    label: "Bhutan’s living capital",
    description: "Explore the capital through its neighborhood shrines, craft traditions, and the daily kora at the National Memorial Chorten.",
    highlights: ["National Memorial Chorten", "Buddha Dordenma", "Folk Heritage Museum", "Tashichho Dzong"],
    bestTime: "Spring and autumn",
  },
  {
    id: "punakha", name: "Punakha Valley", image: "punakha", alt: "Punakha Dzong beside the river",
    label: "The valley of two rivers",
    description: "Visit Punakha Dzong at the confluence of the Pho Chhu and Mo Chhu, then follow footpaths through the surrounding farming villages.",
    highlights: ["Punakha Dzong", "Chimi Lhakhang", "Punakha Suspension Bridge", "Rice-field walks"],
    bestTime: "Spring, autumn, and winter",
  },
  {
    id: "bumthang", name: "Bumthang Valleys", image: "bumthang", alt: "Jambay Lhakhang temple in Bumthang",
    label: "Bhutan’s spiritual heartland",
    description: "Take time to explore the temples and village paths of central Bhutan, with stops at Jambay Lhakhang and the sacred waters of Mebar Tsho.",
    highlights: ["Jambay Lhakhang", "Kurjey Lhakhang", "Tamshing Lhakhang", "Mebar Tsho"],
    bestTime: "Spring and autumn",
  },
  {
    id: "phobjikha", name: "Phobjikha & Gangtey", image: "phobjikha", alt: "Clouds over the green Phobjikha Valley",
    label: "Glacial bowl of the rare black-necked cranes", elevation: "3,000 m (9,843 ft)",
    description: "A sweeping U-shaped glacial valley bordering Jigme Singye Wangchuck National Park. In autumn, black-necked cranes arrive from the Tibetan plateau. Local tradition holds that they circle Gangtey Goemba three times on arrival.",
    highlights: ["Gangtey Goemba Monastery & Shedra", "Gangtey Nature Trail through blue pine forests", "Black-Necked Crane Visitor & Observation Center", "Farmhouse herbal hot-stone bath"],
    bestTime: "Autumn and winter for crane watching",
  },
];

export const journeys = [
  {
    id: "druk-path", title: "The Druk Path & Tiger’s Nest Kora", style: "pilgrimage", days: 7,
    level: "Moderate", image: "druk", seasons: ["spring", "autumn"],
    description: "A seven-day pilgrimage linking Thimphu, Punakha, and Paro with ridge walks and an ascent to Paro Taktsang.",
    highlights: ["Sunrise meditation at Paro Taktsang", "Sunset kora at Kyichu Lhakhang", "Dochula Pass 108 Chortens"],
  },
  {
    id: "bumthang", title: "Bumthang Sacred Valley Pilgrimage", style: "pilgrimage", days: 9,
    level: "Easy–Moderate", image: "bumthang", seasons: ["spring", "summer", "autumn"],
    description: "Journey into central Bhutan’s spiritual heartland, tracing the footsteps of Guru Padmasambhava across ancient temples.",
    highlights: ["Domestic flight to Bumthang", "Kurjey, Jambay & Tamshing temple kora", "Mebar Tsho (Burning Lake) blessing"],
  },
  {
    id: "happiness-trail", title: "Punakha & Phobjikha Happiness Trail", style: "culture", days: 6,
    level: "Easy", image: "punakha", seasons: ["spring", "autumn", "winter"],
    description: "An unhurried cultural journey through valley fortresses, crane habitats, and village life.",
    highlights: ["Seasonal black-necked crane observation", "Punakha Dzong architectural tour", "Farm-to-table cooking class"],
  },
  {
    id: "western-valleys", title: "Western Valleys Heritage Journey", style: "culture", days: 5,
    level: "Easy", image: "paro", seasons: ["spring", "summer", "autumn", "winter"],
    description: "Explore Bhutan’s western valleys through their temples, crafts, and historic sites.",
    highlights: ["Paro’s temples and museum", "Thimphu craft traditions", "Village walks"],
  },
  {
    id: "jomolhari", title: "Jomolhari Base Camp Trek", style: "trek", days: 14,
    level: "Challenging", image: "mountain", seasons: ["spring", "autumn"],
    description: "Walk into the high Himalayas from the Paro Valley, following river trails toward the foot of Jomolhari.",
    highlights: ["High mountain scenery", "Acclimatization walks", "Jomolhari base camp"],
  },
  {
    id: "tshechu", title: "Bhutan Tshechu Festival Journey", style: "festival", days: 8,
    level: "Easy", image: "thimphu", seasons: ["spring", "autumn"],
    description: "Build a cultural journey around a tshechu and learn about Bhutan’s masked dances and festival traditions.",
    highlights: ["Traditional masked dances", "Dzong visits", "Local craft experiences"],
  },
];
