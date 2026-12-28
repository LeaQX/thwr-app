const landmarks = [
  {
    id: 'main-entrance',
    name: 'Main Entrance',
    type: 'facility',
    x: 20,
    y: 80,
    summary: 'Visitor registration and starting point.',
    background:
      'All visitors register here before entering the reserve. Permits, guide arrangements, and safety briefings are handled at this counter.',
    location: {
      access: 'Accessible by paved road from the main highway. Parking available on site.',
      nearby: ['Visitor Centre', 'Parking Area'],
    },
    activities: ['Registration', 'Safety briefing', 'Permit collection'],
    gallery: [],
    booking: {
      required: false,
    },
  },
  {
    id: 'taman-herba',
    name: 'Taman Herba',
    type: 'trail',
    x: 42,
    y: 65,
    summary: 'A curated herb garden along the main trail.',
    background:
      'A short educational trail showcasing native medicinal and aromatic plants traditionally used by local communities.',
    location: {
      access: '10-minute walk from the Main Entrance along the marked trail.',
      nearby: ['Main Entrance', 'Canopy Viewpoint'],
    },
    activities: ['Guided nature walk', 'Herb identification', 'Photography'],
    gallery: [
      // Add paths like '/gallery/taman-herba-1.jpg' once you upload photos to public/gallery/
    ],
    booking: {
      required: true,
      url: 'https://forms.gle/93mi7Xh3DbikCA9v9', // <-- paste your Google Form link here
      price: 'RM10',
      hours: '8:00 AM – 5:00 PM',
    },
  },
  {
    id: 'research-station',
    name: 'Research Station',
    type: 'facility',
    x: 70,
    y: 30,
    summary: 'On-site labs and biodiversity research hub.',
    background:
      'Field laboratories and accommodation for researchers studying the reserve’s wildlife and forest ecology.',
    location: {
      access: 'Along the eastern service road. Access by prior arrangement.',
      nearby: ['Canopy Viewpoint'],
    },
    activities: ['Research work', 'Field studies', 'Nature observation'],
    gallery: [],
    booking: {
      required: true,
      url: 'https://forms.gle/93mi7Xh3DbikCA9v9', // <-- paste your Google Form link here
      price: 'By arrangement',
      hours: '9:00 AM – 4:00 PM',
    },
  },
  {
    id: 'viewpoint',
    name: 'Canopy Viewpoint',
    type: 'viewpoint',
    x: 55,
    y: 45,
    summary: 'Panoramic overlook of the reserve forest.',
    background:
      'A raised observation deck offering wide views over the primary forest and distant hills.',
    location: {
      access: '15-minute uphill trail from Taman Herba.',
      nearby: ['Taman Herba'],
    },
    activities: ['Wildlife viewing', 'Photography', 'Birdwatching'],
    gallery: [],
    booking: {
      required: false,
    },
  },
];

export default landmarks;