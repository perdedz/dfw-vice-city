// DFW map locations — SVG coords on a 1000×620 viewport
// Oriented: west (Fort Worth) → east (Mesquite), north (Roanoke/Frisco) → south (Dallas)

export const HOUSEHOLDS = {
  irving: {
    id: 'irving',
    label: 'Irving / Farmers Branch',
    sublabel: 'Royal & Rachna',
    members: ['royal', 'rachna'],
    address: '1790 Mercer Pkwy, Farmers Branch TX',
    x: 430, y: 340,
    color: '#00f5ff',
    era: 'Moved here Dec 2021 from Meadow Creek',
  },
  roanoke: {
    id: 'roanoke',
    label: 'Roanoke',
    sublabel: 'Jesmith & Tejal',
    members: ['jesmith', 'tejal', 'kate'],
    address: '4700 Valley Peak CV, Roanoke TX 76262',
    x: 195, y: 130,
    color: '#39ff14',
    era: 'Bought May 2023',
  },
  fortworth: {
    id: 'fortworth',
    label: 'Fort Worth',
    sublabel: 'Denzil & Shivani',
    members: ['denzil', 'shivani'],
    x: 95, y: 370,
    color: '#ff7c00',
    era: 'Denzil in Euless 2021 → Fort Worth later',
  },
  frisco: {
    id: 'frisco',
    label: 'Frisco / Lewisville',
    sublabel: 'Bunty & Anna',
    members: ['bunty', 'anna'],
    address: '2500 Rockbrook Dr, Lewisville TX (prior)',
    x: 390, y: 140,
    color: '#f5c400',
    era: 'Bunty in Coppell 2021 → Lewisville → Frisco',
  },
  plano: {
    id: 'plano',
    label: 'Plano',
    sublabel: 'Craig & Oriestee',
    members: ['craig', 'oriestee'],
    x: 620, y: 175,
    color: '#ff6ec7',
    era: 'Craig confirmed Plano (Broken Bow 2024)',
  },
  mesquite: {
    id: 'mesquite',
    label: 'Mesquite',
    sublabel: 'Olfeeo',
    members: ['olfeeo'],
    x: 760, y: 390,
    color: '#00ff9f',
    era: 'Olfeeo at Grapevine 2021 → Mesquite later',
  },
  austin: {
    id: 'austin',
    label: 'Austin',
    sublabel: 'Stewyn & Lora',
    members: ['stewyn', 'lora'],
    x: 420, y: 590,
    color: '#9b30ff',
    era: 'Added Sep 2024 — 3hr drive from DFW',
    offMap: true,
  },
};

// Key event venues (not households but recurring map locations)
export const VENUES = {
  mercer_house: { id: 'mercer_house', label: 'Mercer House', x: 430, y: 340 },
  att_district: { id: 'att_district', label: 'AT&T Discovery District', x: 510, y: 400 },
  dfw_airport: { id: 'dfw_airport', label: 'DFW Airport', x: 335, y: 270 },
  globe_life: { id: 'globe_life', label: 'Globe Life Field', x: 280, y: 355 },
  grapevine: { id: 'grapevine', label: 'Grapevine', x: 345, y: 245 },
  chandler: { id: 'chandler', label: 'Chandler Lake House', x: 940, y: 490 },
  broken_bow: { id: 'broken_bow', label: 'Broken Bow OK', x: 700, y: 30 },
  fredericksburg: { id: 'fredericksburg', label: 'Fredericksburg TX', x: 200, y: 575 },
  texas_motor: { id: 'texas_motor', label: 'Texas Motor Speedway', x: 230, y: 200 },
  cedar_hill: { id: 'cedar_hill', label: 'Cedar Hill Campground', x: 490, y: 490 },
};

// DFW highway paths for the SVG map (simplified)
export const HIGHWAYS = [
  // I-35E (north-south spine)
  { id: 'i35e', path: 'M 400 30 L 410 130 L 430 250 L 445 370 L 455 490 L 450 590', label: 'I-35E' },
  // I-635 (LBJ, east-west loop)
  { id: 'i635', path: 'M 200 300 L 340 290 L 500 280 L 660 295 L 780 320', label: 'I-635' },
  // I-30 (east-west through Dallas)
  { id: 'i30', path: 'M 95 380 L 250 370 L 430 360 L 580 385 L 760 400', label: 'I-30' },
  // TX-114 (northwest corridor)
  { id: 'tx114', path: 'M 95 350 L 200 290 L 340 255 L 430 250 L 620 230', label: 'TX-114' },
  // TX-121 (Frisco/McKinney)
  { id: 'tx121', path: 'M 390 30 L 400 130 L 415 200 L 430 250', label: 'TX-121' },
  // I-820 (Fort Worth loop)
  { id: 'i820', path: 'M 95 280 L 120 220 L 160 180 L 200 175 L 240 185 L 260 220 L 265 290 L 250 360 L 220 410 L 170 430 L 120 420 L 95 390', label: 'I-820' },
  // I-20 (south Dallas)
  { id: 'i20', path: 'M 95 450 L 280 445 L 490 450 L 680 455 L 780 450', label: 'I-20' },
];
