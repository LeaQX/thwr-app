const landmarks = [
  // ================================================================
  // BUKIT (Hills) — 4 places
  // ================================================================
  {
    id: 'bukit-1',
    name: 'Bukit 1 — FILL IN NAME',
    type: 'bukit',
    x: 30,
    y: 40,
    summary: 'FILL IN: one short sentence for the side panel.',
    background:
      'FILL IN: 2–3 paragraphs about this hill — elevation, ecology, wildlife, cultural notes, and why visitors go here.',
    location: {
      access: 'FILL IN: how to reach (trail from which post, walking time, difficulty).',
      nearby: ['FILL IN nearby landmark names'],
    },
    activities: ['Hiking', 'Birdwatching', 'Photography'],
    gallery: [],
    booking: {
      required: false,
    },
  },
  {
    id: 'bukit-2',
    name: 'Bukit 2 — FILL IN NAME',
    type: 'bukit',
    x: 45,
    y: 55,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Hiking', 'Wildlife observation'],
    gallery: [],
    booking: { required: false },
  },
  {
    id: 'bukit-3',
    name: 'Bukit 3 — FILL IN NAME',
    type: 'bukit',
    x: 60,
    y: 35,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Hiking', 'Photography'],
    gallery: [],
    booking: { required: false },
  },
  {
    id: 'bukit-4',
    name: 'Bukit 4 — FILL IN NAME',
    type: 'bukit',
    x: 50,
    y: 70,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Hiking'],
    gallery: [],
    booking: { required: false },
  },

  // ================================================================
  // SUNGAI & LATA (Rivers & Waterfalls) — 3 places
  // ================================================================
  {
    id: 'lata-1',
    name: 'Lata 1 — FILL IN NAME',
    type: 'lata',
    x: 35,
    y: 25,
    summary: 'FILL IN: short summary for the side panel.',
    background:
      'FILL IN: describe the waterfall — height, river, surrounding forest, swimming spots, wildlife, safety considerations.',
    location: {
      access: 'FILL IN: how to reach (which trail, walking time, difficulty).',
      nearby: ['FILL IN'],
    },
    activities: ['Swimming', 'Photography', 'Nature walk'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/YOUR_FORM_LINK_HERE',
      price: 'FILL IN e.g. RM10',
      hours: 'FILL IN e.g. 8:00 AM – 5:00 PM',
    },
  },
  {
    id: 'lata-2',
    name: 'Lata 2 — FILL IN NAME',
    type: 'lata',
    x: 50,
    y: 30,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Swimming', 'Photography'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/YOUR_FORM_LINK_HERE',
      price: 'FILL IN',
      hours: 'FILL IN',
    },
  },
  {
    id: 'lata-3',
    name: 'Lata 3 — FILL IN NAME',
    type: 'lata',
    x: 65,
    y: 50,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Swimming', 'Photography'],
    gallery: [],
    booking: { required: false },
  },

  // ================================================================
  // DENAI (Trails) — 3 places
  // ================================================================
  {
    id: 'denai-1',
    name: 'Denai 1 — FILL IN NAME',
    type: 'denai',
    x: 25,
    y: 60,
    summary: 'FILL IN: short summary for the side panel.',
    background:
      'FILL IN: describe the trail — length, difficulty, forest type, notable plants/animals, recommended duration.',
    location: {
      access: 'FILL IN: trailhead location, starting point.',
      nearby: ['FILL IN'],
    },
    activities: ['Trekking', 'Nature walk', 'Birdwatching'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/YOUR_FORM_LINK_HERE',
      price: 'FILL IN',
      hours: 'FILL IN',
    },
  },
  {
    id: 'denai-2',
    name: 'Denai 2 — FILL IN NAME',
    type: 'denai',
    x: 40,
    y: 45,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Trekking', 'Nature walk'],
    gallery: [],
    booking: { required: false },
  },
  {
    id: 'denai-3',
    name: 'Denai 3 — FILL IN NAME',
    type: 'denai',
    x: 55,
    y: 75,
    summary: 'FILL IN.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Trekking'],
    gallery: [],
    booking: { required: false },
  },

  // ================================================================
  // GUNUNG (Mountain) — 1 place (Gunung Benum)
  // ================================================================
  {
    id: 'gunung-benum',
    name: 'Gunung Benum',
    type: 'gunung',
    x: 48,
    y: 20,
    summary: 'The highest peak in Tengku Hassanal Wildlife Reserve.',
    background:
      'FILL IN: describe Gunung Benum — elevation, summit view, forest zones, climbing route, permit requirements, safety and preparation.',
    location: {
      access: 'FILL IN: how to reach the trailhead, climbing duration, permit requirements.',
      nearby: ['FILL IN nearby posts/trails'],
    },
    activities: ['Summit climb', 'Camping', 'Photography'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/YOUR_FORM_LINK_HERE',
      price: 'FILL IN',
      hours: 'FILL IN',
    },
  },

  // ================================================================
  // POS (Checkpoints / Ranger Posts) — 4 places
  // ================================================================
  {
    id: 'pos-bukit-rengit',
    name: 'Pos Bukit Rengit',
    type: 'pos',
    x: 35,
    y: 80,
    summary: 'Entry checkpoint and ranger post at Bukit Rengit.',
    background:
      'FILL IN: describe the role of this post — visitor registration, permits, ranger station, safety briefing, facilities available.',
    location: {
      access: 'FILL IN: road access, parking, distance from nearest town.',
      nearby: ['FILL IN'],
    },
    activities: ['Registration', 'Permit check', 'Information'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/YOUR_FORM_LINK_HERE',
      price: 'FILL IN',
      hours: 'FILL IN',
    },
  },
  {
    id: 'pos-perlok',
    name: 'Pos Perlok',
    type: 'pos',
    x: 55,
    y: 65,
    summary: 'Ranger post at Perlok.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Registration', 'Information'],
    gallery: [],
    booking: { required: false },
  },
  {
    id: 'pos-kuala-lompat',
    name: 'Pos Kuala Lompat',
    type: 'pos',
    x: 65,
    y: 40,
    summary: 'Ranger post at Kuala Lompat.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Registration', 'Information'],
    gallery: [],
    booking: { required: false },
  },
  {
    id: 'pos-lembah-klau',
    name: 'Pos Lembah Klau',
    type: 'pos',
    x: 25,
    y: 30,
    summary: 'Ranger post at Lembah Klau.',
    background: 'FILL IN.',
    location: { access: 'FILL IN.', nearby: [] },
    activities: ['Registration', 'Information'],
    gallery: [],
    booking: { required: false },
  },
];

export default landmarks;