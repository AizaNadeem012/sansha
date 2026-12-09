const BUSINESS_NAME = 'SanSha Beauty Lounge';
const TAGLINE = 'Your Beauty, Your Canvas';
const PHONE_DISPLAY = '091-5839119';
const PHONE_HREF = 'tel:+92915839119';
const WHATSAPP_DISPLAY = '0313 9333377';
const WHATSAPP_URL = 'https://wa.me/923139333377';
const EMAIL = 'sansha.lounge@gmail.com';
const ADDRESS = 'Deans Hights, Phase 2, Hayatabad, Peshawar, 25124, Pakistan';
const ADDRESS_SHORT = 'Deans Hights, Phase 2, Hayatabad, Peshawar';
const MAPS_URL = 'https://www.google.com/maps/search/SanSha+Beauty+Lounge+Hayatabad+Peshawar';
const INSTAGRAM_URL = 'https://www.instagram.com/sanshaabeautylounge';
const FACEBOOK_URL = 'https://www.facebook.com/SanshaAbeautylounge';
const TIKTOK_URL = 'https://www.tiktok.com/@sanshaabeautylounge';
const PRICE_NOTICE =
  "For today's service prices and bridal packages, please call or WhatsApp SanSha Beauty Lounge.";

const SERVICE_CATEGORIES = [
  {
    slug: 'hair',
    major: 'HAIR',
    title: 'HAIR',
    subtitle: 'Cut, Colour, Balayage & Keratin',
    image: '/assets/img/sansha/gallery/hair-highlights.jpg',
    icon: '✂',
    filterLabel: 'Hair',
  },
  {
    slug: 'nails',
    major: 'NAILS',
    title: 'NAILS',
    subtitle: 'Manicure, Pedicure, Acrylic & Gel',
    image: '/assets/img/sansha/gallery/salon-pedicure-room.jpg',
    icon: '♧',
    filterLabel: 'Nails',
  },
  {
    slug: 'brows-lashes',
    major: 'BROWS & LASHES',
    title: 'BROWS & LASHES',
    subtitle: 'Lash Extensions, Tinting & Threading',
    image: '/assets/img/sansha/illus-lashes.jpg',
    icon: '♡',
    filterLabel: 'Brows & Lashes',
  },
  {
    slug: 'makeup',
    major: 'MAKEUP & WEDDINGS',
    title: 'MAKEUP',
    subtitle: 'Bridal, Party & Bridal Mehndi',
    image: '/assets/img/sansha/gallery/bridal-makeup-green.jpg',
    icon: '✧',
    filterLabel: 'Makeup',
  },
  {
    slug: 'waxing',
    major: 'WAXING',
    title: 'WAXING',
    subtitle: 'Arms, Legs, Face & Underarms',
    image: '/assets/img/sansha/gallery/salon-waxing-room.jpg',
    icon: '◈',
    filterLabel: 'Waxing',
  },
  {
    slug: 'facial-skin',
    major: 'FACIAL & SKIN',
    title: 'FACIAL & SKIN',
    subtitle: 'Facials, Face & Body Laser, Massage',
    image: '/assets/img/sansha/gallery/salon-laser-room.jpg',
    icon: '✿',
    filterLabel: 'Facial & Skin',
  },
];

const GALLERY_CATEGORIES = ['All', 'Hair', 'Nails', 'Makeup', 'Bridal', 'Skin & Beauty'];

// 32 verified real salon & client photographs from https://sanshabeautylounge.com/gallery/
const GALLERY_ITEMS = [
  {
    index: 0,
    title: 'Bridal Nose Ring & Gold Jewellery',
    categories: ['Bridal', 'Makeup'],
    layout: 'featured-tall',
    focus: 'center 18%',
    homeFeatured: true,
    alt: 'Bridal makeup with nose ring and gold jewellery at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/bridal-makeup-nath.jpg',
  },
  {
    index: 1,
    title: 'Blended Highlights & Blow-Dry',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center 25%',
    homeFeatured: true,
    alt: 'Hair highlights with a smooth blow-dry at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/hair-highlights.jpg',
  },
  {
    index: 2,
    title: 'Bridal Look in Mint Lehenga',
    categories: ['Bridal', 'Makeup'],
    layout: 'tall',
    focus: 'center 15%',
    homeFeatured: true,
    alt: 'Bride in a light green lehenga with henna at SanSha Beauty Lounge, Hayatabad',
    src: '/assets/img/sansha/gallery/bridal-makeup-green.jpg',
  },
  {
    index: 3,
    title: 'Bridal Henna on Hands',
    categories: ['Bridal'],
    layout: 'tall',
    focus: 'center center',
    homeFeatured: true,
    alt: 'Bridal henna on both hands at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/bridal-mehndi-hands.jpg',
  },
  {
    index: 4,
    title: 'Salon Hair Styling Floor',
    categories: ['Hair'],
    layout: 'featured-wide',
    focus: 'center center',
    homeFeatured: true,
    alt: 'Four hair styling chairs and mirrors on the salon floor at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-hair-floor.jpg',
  },
  {
    index: 5,
    title: 'Evening Party Makeup',
    categories: ['Makeup'],
    layout: 'square',
    focus: 'center 18%',
    homeFeatured: true,
    alt: 'Party makeup with a purple saree at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/party-makeup-purple.jpg',
  },
  {
    index: 6,
    title: 'Pedicure & Foot Care Suite',
    categories: ['Nails'],
    layout: 'tall',
    focus: 'center 60%',
    homeFeatured: true,
    alt: 'Pedicure room with chairs and foot basins at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-pedicure-room.jpg',
  },
  {
    index: 7,
    title: 'Laser Skin & Hair Room',
    categories: ['Skin & Beauty'],
    layout: 'wide',
    focus: 'center center',
    homeFeatured: true,
    alt: 'Laser hair and skin treatment room with laser machine at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-laser-room.jpg',
  },
  {
    index: 8,
    title: 'Floral Arch Salon Entrance',
    categories: ['Skin & Beauty'],
    layout: 'wide',
    focus: 'center center',
    homeFeatured: true,
    alt: 'Flower-decorated entrance arch with fairy lights at SanSha Beauty Lounge at night',
    src: '/assets/img/sansha/gallery/entrance-floral-arch.jpg',
  },
  {
    index: 9,
    title: 'Bridal Hairdo & Jewellery',
    categories: ['Bridal', 'Hair'],
    layout: 'tall',
    focus: 'center 20%',
    alt: 'Bridal hairdo with gold jewellery at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/bridal-hairdo.jpg',
  },
  {
    index: 10,
    title: 'Crimson Bridal Makeup',
    categories: ['Bridal', 'Makeup'],
    layout: 'tall',
    focus: 'center 15%',
    alt: 'Bride in red with gold jewellery at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/bridal-makeup-red.jpg',
  },
  {
    index: 11,
    title: 'Maroon Velvet Bridal Look',
    categories: ['Bridal', 'Makeup'],
    layout: 'square',
    focus: 'center 18%',
    alt: 'Bride in a maroon velvet dress with gold jewellery at SanSha Beauty Lounge',
    src: '/assets/img/sansha/gallery/bridal-makeup-maroon.jpg',
  },
  {
    index: 12,
    title: 'Party Glam Portrait',
    categories: ['Makeup'],
    layout: 'square',
    focus: 'center 18%',
    alt: 'Party makeup look in a purple saree at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/party-makeup-door.jpg',
  },
  {
    index: 13,
    title: 'Bridal Pink Lehenga Finish',
    categories: ['Bridal', 'Makeup'],
    layout: 'tall',
    focus: 'center 15%',
    alt: 'Bride in a pink embroidered lehenga inside SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-bridal-lehenga.jpg',
  },
  {
    index: 14,
    title: 'Bridal Mehndi on Feet',
    categories: ['Bridal'],
    layout: 'wide',
    focus: 'center center',
    alt: 'Bridal henna on feet at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/bridal-mehndi-feet.jpg',
  },
  {
    index: 15,
    title: 'Rich Auburn Hair Colour',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center 25%',
    alt: 'Long red hair colour at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/hair-colour-red.jpg',
  },
  {
    index: 16,
    title: 'Soft Curled Blow-Dry',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center 25%',
    alt: 'Long curled hair at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/hair-curls.jpg',
  },
  {
    index: 17,
    title: 'Short Bob & Side Fringe',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center 18%',
    alt: 'Short bob haircut with a side fringe at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/haircut-bob.jpg',
  },
  {
    index: 18,
    title: 'Sleek Smooth Blow-Dry',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center 25%',
    alt: 'Long hair blow-dried smooth at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/hair-blowdry.jpg',
  },
  {
    index: 19,
    title: 'Mirror Styling Stations',
    categories: ['Hair'],
    layout: 'wide',
    focus: 'center center',
    alt: 'Hair styling chairs in front of a large mirror at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/salon-chairs-mirror.jpg',
  },
  {
    index: 20,
    title: 'Main Hair Lounge',
    categories: ['Hair'],
    layout: 'featured-wide',
    focus: 'center center',
    alt: 'Wide view of the hair salon floor with styling chairs at SanSha Beauty Lounge, Hayatabad',
    src: '/assets/img/sansha/gallery/salon-floor-wide.jpg',
  },
  {
    index: 21,
    title: 'Styling Station & Trolley',
    categories: ['Hair'],
    layout: 'wide',
    focus: 'center center',
    alt: 'Hair styling station with chairs, mirrors and product trolley at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/salon-station.jpg',
  },
  {
    index: 22,
    title: 'Hair Wash Lounge',
    categories: ['Hair'],
    layout: 'square',
    focus: 'center center',
    alt: 'Hair wash basins and chairs at SanSha Beauty Lounge',
    src: '/assets/img/sansha/gallery/salon-wash-area.jpg',
  },
  {
    index: 23,
    title: 'Reception & Waiting Lounge',
    categories: ['Skin & Beauty'],
    layout: 'square',
    focus: 'center center',
    alt: 'Reception desk and waiting area at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/salon-reception-desk.jpg',
  },
  {
    index: 24,
    title: 'Salon Product Display',
    categories: ['Skin & Beauty'],
    layout: 'square',
    focus: 'center center',
    alt: 'Product shelves and TV in the reception of SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-reception-shelves.jpg',
  },
  {
    index: 25,
    title: 'Private Waxing Suite',
    categories: ['Skin & Beauty'],
    layout: 'wide',
    focus: 'center center',
    alt: 'Treatment room with a bed and wax warmer at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-waxing-room.jpg',
  },
  {
    index: 26,
    title: 'Facial Care Treatment Room',
    categories: ['Skin & Beauty'],
    layout: 'wide',
    focus: 'center center',
    alt: 'Facial treatment bed with folded towels in a private room at SanSha Beauty Lounge, Peshawar',
    src: '/assets/img/sansha/gallery/salon-facial-towels.jpg',
  },
  {
    index: 27,
    title: 'Skin & Facial Suite',
    categories: ['Skin & Beauty'],
    layout: 'tall',
    focus: 'center center',
    alt: 'Facial treatment room with a bed, sink and towels at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-facial-sink.jpg',
  },
  {
    index: 28,
    title: 'Colour & Treatment Bar',
    categories: ['Hair'],
    layout: 'tall',
    focus: 'center center',
    alt: 'Hair colour and treatment products on a white shelf at SanSha Beauty Lounge, Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/salon-products-shelf.jpg',
  },
  {
    index: 29,
    title: 'Evening Salon Entrance',
    categories: ['Skin & Beauty'],
    layout: 'square',
    focus: 'center center',
    alt: 'SanSha Beauty Lounge entrance at night with a Now Open board',
    src: '/assets/img/sansha/gallery/entrance-night.jpg',
  },
  {
    index: 30,
    title: 'Deans Hights Studio Exterior',
    categories: ['Skin & Beauty'],
    layout: 'square',
    focus: 'center center',
    alt: 'SanSha Beauty Lounge building exterior in Hayatabad, Peshawar',
    src: '/assets/img/sansha/gallery/exterior-building.jpg',
  },
  {
    index: 31,
    title: 'SanSha Studio Signboard',
    categories: ['Skin & Beauty'],
    layout: 'wide',
    focus: 'center center',
    alt: 'SanSha Beauty Lounge sign on the salon building',
    src: '/assets/img/sansha/gallery/exterior-sign.jpg',
  },
];

// 12 verbatim Google reviews from https://sanshabeautylounge.com/reviews/ (3.9 / 5 based on 92 reviews)
const REVIEWS = [
  {
    name: 'anam usman',
    date: 'MAKEUP · A WEEK AGO',
    avatarInitial: 'A',
    avatarBg: '#7870c4',
    verified: true,
    readMore: true,
    text: 'Our experience with miss eman and farah is out class..they did very gud makup of us as we asked they did da same..plus their behaviour is very outstanding they both are soft spoken plus da staff of hairdo is also very freindly sahar nd team..may Allah give much more barakah in ur work',
  },
  {
    name: 'Sumira Afridi',
    date: 'SALON SERVICE · A MONTH AGO',
    avatarInitial: 'S',
    avatarBg: '#5c6bc0',
    verified: true,
    readMore: true,
    text: 'I had a really good experience at Shan Sha Salon today. Sehar did my service and she was very professional, polite, and attentive throughout. I really appreciated the way she understood what I wanted and made sure everything was done perfectly. The service was neat, comfortable, and satisfying. Thank you, Sehar, for the wonderful service. Highly recommended!',
  },
  {
    name: 'farah n05',
    date: 'KERATIN · A MONTH AGO',
    avatarInitial: 'F',
    avatarBg: '#e91e63',
    verified: true,
    readMore: true,
    text: 'Today I got keratin treatment from Sansha beauty lounge. The girl Eeman did a wonderful job. She was very polite and professional. She was very patient and gave me absolute good time and care. I would highly recommend Eeman for hair treatments.',
  },
  {
    name: 'sana jehangir',
    date: 'MANI-PEDI & WAX · A MONTH AGO',
    avatarInitial: 'S',
    avatarBg: '#3f51b5',
    verified: true,
    text: 'I did my Meni pedi and waxing from seher and I just love her services',
  },
  {
    name: 'komal butt',
    date: 'WAXING & HAIR · 2 MONTHS AGO',
    avatarInitial: 'K',
    avatarBg: '#8e6c46',
    verified: true,
    readMore: true,
    text: 'Excellent service and a very professional, friendly, and cooperative staff. Everyone was welcoming, attentive, and made sure I was comfortable throughout. Had a wonderful experience at the parlour! Special thanks to Lubna for the waxing service—she was very professional, gentle, and attentive. And Eman did an amazing job with my hair; she was skilled, friendly, and paid great attention to detail. Both were extremely courteous and made the whole experience comfortable. Highly recommended!',
  },
  {
    name: 'Aiman Hayat',
    date: 'WAXING · 2 MONTHS AGO',
    avatarInitial: 'A',
    avatarBg: '#5c6bc0',
    verified: true,
    readMore: true,
    text: 'I had my waxing session with Lubna at Sansha yesterday and had a wonderful experience. She was extremely hygienic, gentle, and took the time to explain each step. The entire process was comfortable with no pain or rashes. The salon itself is very clean and maintains professional standards. I highly recommend Lubna for anyone looking for a painless and hygienic wax. Will definitely be coming back!',
  },
  {
    name: 'Aqsa Qureshi',
    date: 'WAXING & PROTEIN · 2 MONTHS AGO',
    avatarInitial: 'A',
    avatarBg: '#7870c4',
    verified: true,
    readMore: true,
    text: 'Wonderful waxing experience with lovely Ms. Lubna. She was very supportive, kind, and soft-spoken. The service was excellent, and I would definitely love to visit again. Had a great experience at Sansha Beauty Salon with Ms. Eman. She was professional, kind, and soft-spoken. Loved the hair protein treatment and the results. Definitely recommend her.',
  },
  {
    name: 'Beena Fatima',
    date: 'HAIRCUT · 2 MONTHS AGO',
    avatarInitial: 'B',
    avatarBg: '#e91e63',
    verified: true,
    readMore: true,
    text: "AOA, I'm Fatima. Had my haircut today at San Shah Salon. The staff was very welcoming and helpful. Special thanks to Miss Lubna — she's highly skilled, professional, and gave me a beautiful, elegant cut. Mashallah. Will definitely visit again!",
  },
  {
    name: 'WAQAS AHMED',
    date: 'FACIAL & PLUCKING · 2 MONTHS AGO',
    avatarInitial: 'W',
    avatarBg: '#3f51b5',
    verified: true,
    readMore: true,
    text: "I'm very satisfied with the facial and plucking service my wife received from Ms. Seher. The work was excellent, neat, and professional. She was very cooperative and paid great attention to detail. Highly recommended!",
  },
  {
    name: 'Kiran Yousaf',
    date: 'MAKEUP · 2 MONTHS AGO',
    avatarInitial: 'K',
    avatarBg: '#8e6c46',
    verified: true,
    text: 'My review for eman I am very well satisfied and extremely happy with my makeup look..she very nice and do my makeup as i wanted',
  },
  {
    name: 'Hania Abid',
    date: 'WAXING · 2 MONTHS AGO',
    avatarInitial: 'H',
    avatarBg: '#7870c4',
    verified: true,
    text: "Lubna did my wax and this is my 8 wax session with her and she's so kind polite and well behaved. Am so satisfied with her.",
  },
  {
    name: 'Nabeeha Khanum',
    date: 'HAIR DYE · 2 MONTHS AGO',
    avatarInitial: 'N',
    avatarBg: '#5c6bc0',
    verified: true,
    text: 'My experience with eman was amazing. Suvh a lovely soul and perfect dye done by her.',
  },
];

// Verified SanSha services & descriptions (no invented prices)
const SUBCATEGORIES = [
  {
    id: 'mv-tw-group-0',
    title: 'Haircut, Styling & Blow-dry',
    count: 2,
    major: 'HAIR',
    services: [
      {
        title: 'Haircut and Styling',
        variants: [
          {
            name: 'Regular trim, restyle, cut & blow-dry, and event hair styling',
            duration: 'Walk-in salon · Book ahead for event styling',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Hair Wash and Blow-dry',
        variants: [
          {
            name: 'Refreshing wash and smooth or curled blow-dry finish',
            duration: 'Walk-in salon · Open daily 10:00 AM – 7:30 PM',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-1',
    title: 'Hair Colour & Balayage',
    count: 2,
    major: 'HAIR',
    services: [
      {
        title: 'Hair Colour',
        variants: [
          {
            name: 'Full head hair dye and custom shade consultation',
            duration: 'Send a photo of your desired shade on WhatsApp',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Balayage and Highlights',
        variants: [
          {
            name: 'Hand-painted soft balayage blend, highlights, and contrast streaks',
            duration: 'Advance booking recommended for multi-step colour',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-2',
    title: 'Keratin & Protein Treatments',
    count: 2,
    major: 'HAIR',
    services: [
      {
        title: 'Keratin Treatment',
        variants: [
          {
            name: 'Smooths frizzy, unmanageable hair and calms frizz (not permanent straightening)',
            duration: 'Book ahead by phone or WhatsApp for hair length quote',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Protein Treatment',
        variants: [
          {
            name: 'Gentler smoothing and restorative care for dry or rough hair',
            duration: 'In-salon assessment for hair type and length',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-3',
    title: 'Manicure & Pedicure',
    count: 2,
    major: 'NAILS',
    services: [
      {
        title: 'Manicure',
        variants: [
          {
            name: 'Whitening manicure — nail shaping, cleaning, hand care, and polish',
            duration: 'Walk-in welcome daily',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Pedicure',
        variants: [
          {
            name: 'Whitening pedicure — foot soak, foot care, toenail shaping, and polish',
            duration: 'Walk-in welcome daily',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-4',
    title: 'Acrylic & Gel Nails',
    count: 2,
    major: 'NAILS',
    services: [
      {
        title: 'Acrylic Nails',
        variants: [
          {
            name: 'Full sets, fills, and nail art for long shapes and durable wear',
            duration: 'Walk-in or book ahead on WhatsApp',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Gel Nails',
        variants: [
          {
            name: 'Lighter, natural-looking gel finish cured under lamp',
            duration: 'Walk-in or book ahead on WhatsApp',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-5',
    title: 'Lashes, Brows & Threading',
    count: 3,
    major: 'BROWS & LASHES',
    services: [
      {
        title: 'Lash Extensions',
        variants: [
          {
            name: 'Single lashes applied lash by lash for natural or fuller event looks; fills available',
            duration: 'Call or WhatsApp to confirm availability',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Eyebrow Tinting',
        variants: [
          {
            name: 'Colour brushed onto brow hairs for darker, naturally defined brows',
            duration: 'Walk-in welcome daily',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Threading',
        variants: [
          {
            name: 'Eyebrow threading, facial hair threading, and plucking',
            duration: 'Walk-in welcome — no appointment needed',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-6',
    title: 'Bridal, Party Makeup & Mehndi',
    count: 3,
    major: 'MAKEUP & WEDDINGS',
    services: [
      {
        title: 'Bridal Makeup',
        variants: [
          {
            name: 'Full bridal makeup with hairdo for Barat, Walima, Nikah, Mehndi & Engagement',
            duration: 'Advance booking required — book by function & event date',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Party Makeup',
        variants: [
          {
            name: 'Lighter makeup look with hairdo for engagements, dinners, Eid, and family events',
            duration: 'Book ahead on WhatsApp with event date',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Bridal Mehndi',
        variants: [
          {
            name: 'Henna application on hands and feet for brides and wedding guests',
            duration: 'Advance booking recommended before wedding events',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-7',
    title: 'Waxing Services',
    count: 1,
    major: 'WAXING',
    services: [
      {
        title: 'Waxing for Arms, Legs, Face and Underarms',
        multi: true,
        variants: [
          {
            name: 'Arms, full or lower legs, face (upper lip, chin, cheeks), underarms & full body',
            duration: 'Walk-in welcome — private waxing room',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
  {
    id: 'mv-tw-group-8',
    title: 'Facials, Laser & Massage',
    count: 4,
    major: 'FACIAL & SKIN',
    services: [
      {
        title: 'Facial Treatments',
        variants: [
          {
            name: 'Whitening facial, Organic facial, Derma facial, and Skin polish in private rooms',
            duration: 'Walk-in welcome or WhatsApp to hold a room',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Face Laser',
        variants: [
          {
            name: 'Targeted laser hair reduction sessions for facial areas after in-person consultation',
            duration: 'In-person consultation before session course',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Body Laser',
        variants: [
          {
            name: 'Laser hair reduction sessions for arms, legs, and full body',
            duration: 'In-person consultation before session course',
            price: 'Ask on WhatsApp',
          },
        ],
      },
      {
        title: 'Massage',
        variants: [
          {
            name: 'Relaxing treatment-bed massage for shoulders, back, and neck in a private room',
            duration: 'In-salon service only · No home service',
            price: 'Ask on WhatsApp',
          },
        ],
      },
    ],
  },
];

const FAQS = [
  {
    question: 'Where is SanSha Beauty Lounge located?',
    answer:
      'SanSha Beauty Lounge is at Deans Hights, Phase 2, Hayatabad, Peshawar, 25124, Pakistan — close to the main Phase 2 market. Call 091-5839119 or message on WhatsApp at 0313 9333377 if you need directions before you visit.',
  },
  {
    question: 'Do I need an appointment?',
    answer:
      'SanSha Beauty Lounge is a walk-in salon — most services do not require an appointment. For bridal makeup and longer treatments (such as keratin or multi-step hair colour), booking ahead by phone or WhatsApp keeps a time for you so you do not have to wait.',
  },
  {
    question: 'How can I book through WhatsApp?',
    answer:
      'Send a WhatsApp message to 0313 9333377 (https://wa.me/923139333377) with the service you want and the day you would like to visit. For bridal makeup, include your event date and function (Barat, Walima, Nikah, Mehndi, or Engagement) so the salon can confirm your slot.',
  },
  {
    question: 'What beauty services are available?',
    answer:
      'SanSha offers 16 services under one roof: haircuts, styling, wash & blow-dry, hair colour, balayage & highlights, keratin & protein treatments, bridal & party makeup, bridal mehndi, facials, face & body laser, waxing & threading, lash extensions, eyebrow tinting, manicure, pedicure, acrylic & gel nails, and massage.',
  },
  {
    question: 'What are the opening hours?',
    answer:
      'SanSha Beauty Lounge is open Monday to Sunday, 10:00 AM – 7:30 PM (seven days a week). You can walk in during opening hours or call 091-5839119 / WhatsApp 0313 9333377 ahead of your visit.',
  },
  {
    question: 'Can I book multiple services in one visit?',
    answer:
      'Yes — message the salon on WhatsApp at 0313 9333377 with the services you want and the day you plan to come, and the salon will arrange them in one visit where possible. For bridal bookings or longer treatments, booking ahead keeps your whole slot together.',
  },
  {
    question: 'How can I get service prices?',
    answer:
      "SanSha does not publish a fixed price list online because pricing depends on hair length, treatment details, or event requirements. For today's service prices and bridal packages, please call 091-5839119 or WhatsApp SanSha Beauty Lounge on 0313 9333377.",
  },
];

const OPENING_HOURS = [
  { day: 'Monday – Sunday', times: '10:00 AM – 7:30 PM' },
  { day: 'Walk-ins', times: 'Welcome daily' },
  { day: 'Bridal & Long Visits', times: 'Book ahead' },
];

const INQUIRY_SERVICES = [
  'Bridal Makeup',
  'Party Makeup',
  'Bridal Mehndi',
  'Haircut and Styling',
  'Hair Colour',
  'Balayage and Highlights',
  'Keratin Treatment',
  'Protein Treatment',
  'Hair Wash and Blow-dry',
  'Manicure',
  'Pedicure',
  'Acrylic Nails',
  'Gel Nails',
  'Lash Extensions',
  'Eyebrow Tinting',
  'Threading',
  'Waxing (Arms, Legs, Face & Underarms)',
  'Facial Treatments',
  'Face Laser',
  'Body Laser',
  'Massage',
];

const HAIR_SHADES = [
  {
    id: 'chocolate-brown',
    name: 'Chocolate Brown',
    tone: 'Deep Cocoa Brunette',
    swatch: '#4a2c1d',
    rgb: [74, 44, 29],
    strength: 0.62,
    lightLift: -18,
    balayage: false,
  },
  {
    id: 'caramel-brown',
    name: 'Caramel Brown',
    tone: 'Warm Golden Caramel',
    swatch: '#8b5a2b',
    rgb: [152, 98, 48],
    strength: 0.56,
    lightLift: 12,
    balayage: false,
  },
  {
    id: 'honey-blonde',
    name: 'Honey Blonde',
    tone: 'Sunlit Warm Honey',
    swatch: '#c99a5b',
    rgb: [204, 155, 86],
    strength: 0.58,
    lightLift: 34,
    balayage: false,
  },
  {
    id: 'ash-blonde',
    name: 'Ash Blonde',
    tone: 'Cool Smoky Ash',
    swatch: '#b7b09c',
    rgb: [184, 176, 154],
    strength: 0.56,
    lightLift: 36,
    balayage: false,
  },
  {
    id: 'burgundy',
    name: 'Burgundy',
    tone: 'Deep Berry Wine',
    swatch: '#6b1c2f',
    rgb: [122, 24, 52],
    strength: 0.64,
    lightLift: -4,
    balayage: false,
  },
  {
    id: 'copper',
    name: 'Copper',
    tone: 'Vibrant Warm Auburn',
    swatch: '#b55228',
    rgb: [190, 82, 36],
    strength: 0.6,
    lightLift: 16,
    balayage: false,
  },
  {
    id: 'black',
    name: 'Jet Black',
    tone: 'Glossy Espresso Noir',
    swatch: '#19181a',
    rgb: [24, 23, 26],
    strength: 0.72,
    lightLift: -38,
    balayage: false,
  },
  {
    id: 'caramel-balayage',
    name: 'Caramel Balayage',
    tone: 'Balayage-Inspired Warm Ends',
    swatch: 'linear-gradient(180deg, #3b261a 0%, #9c6834 65%, #c99254 100%)',
    rgb: [178, 120, 62],
    strength: 0.62,
    lightLift: 24,
    balayage: true,
  },
  {
    id: 'honey-ash-balayage',
    name: 'Honey Ash Balayage',
    tone: 'Balayage-Inspired Cool & Golden Melt',
    swatch: 'linear-gradient(180deg, #362922 0%, #9b8c74 62%, #cbb896 100%)',
    rgb: [196, 174, 134],
    strength: 0.6,
    lightLift: 32,
    balayage: true,
  },
];

const BRIDAL_LOOKS = [
  {
    id: 'bridal-nath',
    category: 'Bridal Makeup',
    title: 'Classic Bridal Makeup & Nath',
    subtitle: 'Soft sculpted eyes, luminous complexion, and traditional gold jewellery finish.',
    src: '/assets/img/sansha/gallery/bridal-makeup-nath.jpg',
    focus: 'center 18%',
    isIllustration: false,
  },
  {
    id: 'bridal-green',
    category: 'Bridal Makeup',
    title: 'Mehndi / Nikah Mint Lehenga Look',
    subtitle: 'Fresh luminous bridal makeup paired with soft side-swept waves.',
    src: '/assets/img/sansha/gallery/bridal-makeup-green.jpg',
    focus: 'center 15%',
    isIllustration: false,
  },
  {
    id: 'bridal-red',
    category: 'Bridal Makeup',
    title: 'Crimson Barat Bridal Glam',
    subtitle: 'Bold traditional red bridal look crafted for Barat evening lighting.',
    src: '/assets/img/sansha/gallery/bridal-makeup-red.jpg',
    focus: 'center 15%',
    isIllustration: false,
  },
  {
    id: 'bridal-maroon',
    category: 'Bridal Makeup',
    title: 'Maroon Velvet Bridal Finish',
    subtitle: 'Deep berry-crimson lip and defined eye makeup with statement gold sets.',
    src: '/assets/img/sansha/gallery/bridal-makeup-maroon.jpg',
    focus: 'center 18%',
    isIllustration: false,
  },
  {
    id: 'bridal-pink-lehenga',
    category: 'Bridal Makeup',
    title: 'Walima Rose & Pastel Bridal Look',
    subtitle: 'Soft rosy tones and refined bridal glow for daytime or Walima receptions.',
    src: '/assets/img/sansha/gallery/salon-bridal-lehenga.jpg',
    focus: 'center 15%',
    isIllustration: false,
  },
  {
    id: 'party-purple',
    category: 'Bridal Makeup',
    title: 'Engagement / Bridal Guest Glam',
    subtitle: 'Balanced party and engagement look with polished eyes and radiant finish.',
    src: '/assets/img/sansha/gallery/party-makeup-purple.jpg',
    focus: 'center 18%',
    isIllustration: false,
  },
  {
    id: 'bridal-hairdo',
    category: 'Bridal Hairstyles',
    title: 'Voluminous Bridal Updo & Jewellery',
    subtitle: 'Structured bridal hairdo styled to support heavy jhoomar and dupatta setting.',
    src: '/assets/img/sansha/gallery/bridal-hairdo.jpg',
    focus: 'center 20%',
    isIllustration: false,
  },
  {
    id: 'hair-curls-look',
    category: 'Bridal Hairstyles',
    title: 'Cascading Bridal Curls',
    subtitle: 'Long glossy sculpted curls ideal for Walima, Mehndi, or Engagement.',
    src: '/assets/img/sansha/gallery/hair-curls.jpg',
    focus: 'center 25%',
    isIllustration: false,
  },
  {
    id: 'hair-highlights-look',
    category: 'Bridal Hairstyles',
    title: 'Dimensional Highlights & Blow-Dry',
    subtitle: 'Soft blended highlights and sleek volume pre-styled for wedding week.',
    src: '/assets/img/sansha/gallery/hair-highlights.jpg',
    focus: 'center 25%',
    isIllustration: false,
  },
  {
    id: 'hair-blowdry-look',
    category: 'Bridal Hairstyles',
    title: 'Smooth Silk Blow-Dry Finish',
    subtitle: 'Polished smooth finish for Nikah or pre-wedding family events.',
    src: '/assets/img/sansha/gallery/hair-blowdry.jpg',
    focus: 'center 25%',
    isIllustration: false,
  },
  {
    id: 'nail-pedicure-suite',
    category: 'Nail Designs',
    title: 'Bridal Mani-Pedi & Nail Care',
    subtitle: 'Whitening manicure and pedicure preparation in our private pedicure suite.',
    src: '/assets/img/sansha/gallery/salon-pedicure-room.jpg',
    focus: 'center 55%',
    isIllustration: false,
  },
  {
    id: 'nail-french-ref',
    category: 'Nail Designs',
    title: 'Acrylic & Gel French Nail Finish',
    subtitle: 'Service reference illustration for clean French acrylic or gel bridal nails.',
    src: '/assets/img/sansha/illus-nails.jpg',
    focus: 'center center',
    isIllustration: true,
  },
  {
    id: 'bridal-mehndi-hands-look',
    category: 'Bridal Mehndi & Beauty',
    title: 'Intricate Bridal Hands Mehndi',
    subtitle: 'Detailed dark-stain henna design across both hands and wrists for Mehndi night.',
    src: '/assets/img/sansha/gallery/bridal-mehndi-hands.jpg',
    focus: 'center center',
    isIllustration: false,
  },
  {
    id: 'bridal-mehndi-feet-look',
    category: 'Bridal Mehndi & Beauty',
    title: 'Traditional Bridal Feet Mehndi',
    subtitle: 'Classic bridal henna motifs tailored for feet and ankles.',
    src: '/assets/img/sansha/gallery/bridal-mehndi-feet.jpg',
    focus: 'center center',
    isIllustration: false,
  },
  {
    id: 'bridal-facial-prep',
    category: 'Bridal Mehndi & Beauty',
    title: 'Pre-Wedding Facial & Skin Glow',
    subtitle: 'Whitening, Organic, or Derma facial sessions in our private treatment rooms.',
    src: '/assets/img/sansha/gallery/salon-facial-towels.jpg',
    focus: 'center center',
    isIllustration: false,
  },
];

function buildWhatsAppHref(serviceName) {
  const msg = serviceName
    ? `Hello SanSha Beauty Lounge, I would like to inquire about ${serviceName}.`
    : 'Hello SanSha Beauty Lounge, I would like to inquire about booking a visit.';
  return `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`;
}

module.exports = {
  BUSINESS_NAME,
  TAGLINE,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  EMAIL,
  ADDRESS,
  ADDRESS_SHORT,
  MAPS_URL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  TIKTOK_URL,
  PRICE_NOTICE,
  SERVICE_CATEGORIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  REVIEWS,
  SUBCATEGORIES,
  FAQS,
  OPENING_HOURS,
  INQUIRY_SERVICES,
  HAIR_SHADES,
  BRIDAL_LOOKS,
  buildWhatsAppHref,
};
