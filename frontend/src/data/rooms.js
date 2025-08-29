import twin_room_1 from '../assets/twin_room_1.jpg'
import bed_room_1 from '../assets/bed_room_1.jpg'
import env_room from '../assets/env_room.jpg'
import bed_room_4 from '../assets/bed_room_4.jpg'
import honeymoon_room from '../assets/honeymoon_room.jpg'
import family_room1 from '../assets/family_room1.jpg'
import bed_room_2 from '../assets/bed_room_2.jpg'



const rooms = [
  {
    id: 1,
    title: 'Master Suite',
    beds: '1 King Bed',
    size: '38 m²',
    view: 'Sea view, balcony',
    price: 120,
    image: bed_room_1,
    description:
      'Spacious room with a private balcony overlooking the ocean, curated decor, and rainfall shower. Perfect for couples or solo travelers seeking comfort.',
    amenities: [
      'Private balcony',
      'Complimentary breakfast',
      'Smart TV',
      'Rainfall shower',
      'Tea & coffee',
      'Mini fridge',
    ],
  },
  {
    id: 2,
    title: 'Garden Suite',
    beds: '2 Twin Beds',
    size: '42 m²',
    view: 'Garden view, patio',
    price: 100,
    image: env_room,
    description:
      'Nestled near the courtyard, this airy suite offers greenery views and a cozy lounging corner.',
    amenities: [
      'Outdoor patio',
      'Work desk',
      'Complimentary water',
      'Air conditioning',
      'Wardrobe',
    ],
  },

  {
    id: 3,
    title: 'Family Twin Suite',
    beds: '1 Queen + 2 Twins',
    size: '55 m²',
    view: 'City view',
    price: 150,
    image: bed_room_4,
    description:
      'A roomy setup ideal for families, featuring a cozy living corner and extra storage.',
    amenities: [
      'Sofa corner',
      'Microwave',
      'Mini bar',
      'Two bathrooms',
      'Crib on request',
    ],
  },

  {
    id: 4,
    title: 'Twin Suite',
    beds: '1 Queen + 2 Twins',
    size: '55 m²',
    view: 'City view',
    price: 150,
    image: twin_room_1,
    description:
      'A roomy setup ideal for families, featuring a cozy living corner and extra storage.',
    amenities: [
      'Sofa corner',
      'Microwave',
      'Mini bar',
      'Two bathrooms',
      'Crib on request',
    ],
  },
  {
    id: 4,
    title: 'Family Suite',
    beds: '1 Queen + 2 Twins',
    size: '55 m²',
    view: 'City view',
    price: 150,
    image: bed_room_2,
    description:
      'A roomy setup ideal for families, featuring a cozy living corner and extra storage.',
    amenities: [
      'Sofa corner',
      'Microwave',
      'Mini bar',
      'Two bathrooms',
      'Crib on request',
    ],
  },
  {
    id: 5,
    title: 'Honeymoon Suite',
    beds: '1 King Bed',
    size: '48 m²',
    view: 'Garden view, balcony',
    price: 180,
    image: honeymoon_room,
    description:
      'Designed for couples, this romantic suite offers elegant decor, a private balcony, and premium comfort.',
    amenities: [
      'Romantic decor',
      'Private balcony',
      'Complimentary wine',
      'Smart TV',
      'Rainfall shower',
    ],
  },

  {
    id: 6,
    title: 'Master Family Suite',
    beds: '1 Large King Bed',
    size: '78 m²',
    view: 'City view, balcony',
    price: 180,
    image: family_room1,
    description:
      'Designed for families, this romantic suite offers elegant decor, a private balcony, and premium comfort.',
    amenities: [
      'Romantic decor',
      'Private balcony',
      'Complimentary wine',
      'Smart TV',
      'Rainfall shower',
    ],
  },
]

export default rooms
