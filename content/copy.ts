export interface LandingSite {
  id: string;
  name: string;
  coordinates: string;
  elevation: string;
  temperature: string;
  radiation: string;
  dustStormRisk: string;
  solCount: string;
  description: string;
  lat: number;
  lng: number;
}

export interface ColonyHotspot {
  id: string;
  title: string;
  sector: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  x: number; // percentage
  y: number; // percentage
}

export const BRAND = {
  name: "ARES",
  tagline: "The next home is waiting.",
  description: "ARES is humanity's primary deep-space infrastructure syndicate, pioneering permanent, autonomous colonization of the Martian surface.",
  metaTitle: "ARES — The Next Home Is Waiting",
  metaDescription: "Cinematic Mars colonization expedition. Reserve your civilian seat on Humanity's first inter-planetary manifest.",
  credit: "Fictional project by Mani",
  colors: {
    void: "#050505",
    bone: "#E8E2D9",
    orange: "#FF5A1F",
    gold: "#F5B66B",
    teal: "#1B3A4B",
  },
};

export const CHAPTERS = [
  { id: "preloader", title: "COUNTDOWN", code: "CH-00" },
  { id: "launch", title: "LAUNCH", code: "CH-01", tMinus: "T-00:00:00" },
  { id: "orbit", title: "ORBIT", code: "CH-02", distance: "400 KM" },
  { id: "trajectory", title: "TRAJECTORY", code: "CH-03", days: "182 DAYS" },
  { id: "descent", title: "DESCENT", code: "CH-04", mach: "MACH 27" },
  { id: "globe", title: "OUTPOSTS", code: "CH-05", planet: "MARS IV" },
  { id: "colony", title: "COLONY", code: "CH-06", sector: "SECTOR ARES-ALPHA" },
  { id: "night", title: "NIGHTFALL", code: "CH-07", sol: "SOL 001" },
  { id: "reserve", title: "MANIFEST", code: "CH-08", status: "OPEN" },
];

export const CHAPTER_CONTENT = {
  launch: {
    headline: "WE ARE LEAVING.",
    subtext: "Atmospheric departure sequence initiated. Earth gravity decoupled at T+00:02:40.",
    telemetry: {
      altitude: "128,400 M",
      velocity: "7,820 M/S",
      stage: "STAGE 1 SEPARATION",
      thrust: "34.5 MN",
    },
  },
  orbit: {
    headline: "ONE PLANET WAS NEVER ENOUGH.",
    subtext: "Low Earth parking orbit achieved. Trans-Mars Injection burn scheduled at 04:18 UTC.",
    telemetry: {
      altitude: "412 KM",
      velocity: "11.2 KM/S",
      inclination: "28.5 DEG",
      targetDistance: "225.4M KM",
    },
  },
  trajectory: {
    headline: "THE HOHMANN PASSAGE.",
    subtext: "225 million kilometers across the interplanetary void. 180 days inside the pressurized carbon spine.",
    waypoints: [
      { id: "dep", name: "DEPARTURE", desc: "LEO Injection burn, Earth departure vector locked." },
      { id: "mid", name: "MIDCOURSE BURN", desc: "Fine-grain thruster pulse for Mars rendezvous correction." },
      { id: "arr", name: "ARRIVAL", desc: "Aerocapture window engagement and hypersonic re-entry." },
    ],
  },
  descent: {
    headline: "THE DUST SETTLES.",
    subtext: "Atmospheric entry via retrograde plasma shield. Decelerating from Mach 27 to terminal touchdown.",
    telemetry: {
      deceleration: "4.8 G",
      plasmaTemp: "1,940 °C",
      terminalSpeed: "12 M/S",
      radarLock: "SURFACE CONFIRMED",
    },
  },
  night: {
    headline: "HOME, 225 MILLION KM AWAY.",
    subtext: "Under the iron night sky, humanity lights its second permanent hearth.",
    metrics: [
      { label: "TARGET POPULATION", value: "10,000", suffix: "+" },
      { label: "SOLS LOGGED", value: "1,428", suffix: " SOLS" },
      { label: "PRESSURIZED DOMES", value: "36", suffix: " UNITS" },
      { label: "O2 GENERATION CAPACITY", value: "98.4", suffix: "%" },
    ],
  },
};

export const LANDING_SITES: LandingSite[] = [
  {
    id: "jezero",
    name: "JEZERO CRATER",
    coordinates: "18.38° N, 77.58° E",
    elevation: "-2,500 M",
    temperature: "-65°C TO +5°C",
    radiation: "0.48 mSv / SOL",
    dustStormRisk: "MODERATE (SEASONAL)",
    solCount: "840 SOLS ACTIVE",
    description: "Ancient river delta rich in clay minerals and subterranean ice reservoirs. Site of ARES Primary Science & Agricultural Nexus.",
    lat: 18.38,
    lng: 77.58,
  },
  {
    id: "olympus",
    name: "OLYMPUS MONS",
    coordinates: "18.65° N, 226.2° E",
    elevation: "+21,287 M",
    temperature: "-110°C TO -20°C",
    radiation: "0.72 mSv / SOL",
    dustStormRisk: "MINIMAL (ABOVE DUST CEILING)",
    solCount: "512 SOLS ACTIVE",
    description: "The tallest planetary shield volcano in the Solar System. Deep lava tubes offer complete cosmic radiation shelter and geothermal tapping.",
    lat: 18.65,
    lng: 226.2,
  },
  {
    id: "valles",
    name: "VALLES MARINERIS",
    coordinates: "13.9° S, 300.8° E",
    elevation: "-7,000 M",
    temperature: "-55°C TO +12°C",
    radiation: "0.36 mSv / SOL",
    dustStormRisk: "ELEVATED (CANYON WINDS)",
    solCount: "1,120 SOLS ACTIVE",
    description: "Grand Canyon of Mars spanning 4,000 km. Dense atmospheric pocket with enhanced surface pressure and heavy mineral deposits.",
    lat: -13.9,
    lng: 300.8,
  },
];

export const COLONY_HOTSPOTS: ColonyHotspot[] = [
  {
    id: "habitat",
    title: "BIOSPHERIC HABITAT ALPHA",
    sector: "SEC-01",
    subtitle: "Triple-hull Kevlar & regolith shielded geodesic domes.",
    description: "Pressurized to 101.3 kPa with artificial nitrogen-oxygen balance. Accommodates 320 expeditionary colonists per module with radiation-shielded sleeping suites.",
    specs: [
      { label: "STRUCTURAL DIAMETER", value: "120 METERS" },
      { label: "REGOLITH SHIELD", value: "3.2 METERS" },
      { label: "ATMOSPHERIC BLEND", value: "78% N2 / 21% O2" },
    ],
    x: 28,
    y: 42,
  },
  {
    id: "greenhouse",
    title: "HYDROPONIC ARBORETUM",
    sector: "SEC-02",
    subtitle: "Closed-loop spirulina and automated aeroponic crop rows.",
    description: "Fed by filtered sub-surface permafrost extractors. Generates 4,200 kg of caloric biomass daily while scrubbing ambient carbon dioxide.",
    specs: [
      { label: "CALORIC OUTPUT", value: "4,200 KCAL/SOL" },
      { label: "WATER RECYCLING", value: "98.7% EFFICIENCY" },
      { label: "UV SPECTRUM", value: "FULL PAR SOLAR" },
    ],
    x: 52,
    y: 35,
  },
  {
    id: "power",
    title: "COMPACT FISSION ARRAY",
    sector: "SEC-03",
    subtitle: "Kilopower Stirling molten salt nuclear grid.",
    description: "Subterranean modular reactors delivering non-intermittent base load power regardless of global dust storms or solar angle.",
    specs: [
      { label: "OUTPUT CAPACITY", value: "45 MEGAWATTS" },
      { label: "CORE LIFETIME", value: "30 EARTH YEARS" },
      { label: "THERMAL RECOVERY", value: "100% DISTRICT HEAT" },
    ],
    x: 74,
    y: 58,
  },
  {
    id: "launchbay",
    title: "EXPEDITIONARY LAUNCH BAY",
    sector: "SEC-04",
    subtitle: "Methane-LOX refuelling apron and cargo crane gantry.",
    description: "Synthesizes rocket propellant directly from Martian carbon dioxide and glacial ice via automated Sabatier reactor arrays.",
    specs: [
      { label: "SABATIER RATE", value: "1,200 KG/SOL" },
      { label: "PAD DIA.", value: "85 METERS" },
      { label: "RELOAD TURNAROUND", value: "72 HOURS" },
    ],
    x: 84,
    y: 76,
  },
];

export const SEAT_CLASSES = [
  {
    id: "pioneer",
    name: "PIONEER TIER",
    code: "CLS-01",
    perks: "Private pressurized berth, zero-G training clearance, 60kg baggage allotment, hydroponic garden access.",
    price: "MANIFEST ALLOCATION 01",
  },
  {
    id: "specialist",
    name: "MISSION SPECIALIST",
    code: "CLS-02",
    perks: "Laboratory workspace priority, priority descent egress, bio-telemetry suite, double payload allowance.",
    price: "MANIFEST ALLOCATION 02",
  },
  {
    id: "consortium",
    name: "CONSORTIUM FOUNDER",
    code: "CLS-03",
    perks: "Primary dome residence suite, private observatory deck pass, permanent colonial council voting seat.",
    price: "MANIFEST ALLOCATION 03",
  },
];
