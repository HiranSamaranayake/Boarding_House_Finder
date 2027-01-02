/**
 * TEMPORARY Day 2 UI preview fixture (fictional Sri Lankan demonstration records).
 *
 * IMPORTANT:
 * - Kept strictly outside reusable UI components so BoardingHouseCard and
 *   BoardingHouseGrid remain 100% data-driven.
 * - Scheduled to be removed on Day 7 when live Spring Boot REST API calls
 *   retrieve these records directly from PostgreSQL (seeded via DataSeeder.java).
 */
export const TEMP_PREVIEW_LISTINGS = [
  {
    id: 1,
    name: 'Green Valley Boarding House',
    location: 'Badulla',
    address: 'Near Uva Wellassa University, Badulla',
    price: 12000,
    roomType: 'Single Room',
    facilities: ['Wi-Fi', 'Bed', 'Study Table', 'Shared Kitchen'],
    availability: 'AVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/green-valley.jpg',
  },
  {
    id: 2,
    name: 'City Comfort Residence',
    location: 'Colombo',
    address: 'Nugegoda, Colombo',
    price: 18000,
    roomType: 'Shared Room',
    facilities: ['Wi-Fi', 'Bed', 'Parking', 'Water Supply'],
    availability: 'AVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/city-comfort.jpg',
  },
  {
    id: 3,
    name: 'University View Boarding',
    location: 'Badulla',
    address: 'Near Uva Wellassa University',
    price: 15000,
    roomType: 'Double Room',
    facilities: ['Wi-Fi', 'Study Table', 'Attached Bathroom', 'Bed'],
    availability: 'AVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/university-view.jpg',
  },
  {
    id: 4,
    name: 'Hilltop Student Residence',
    location: 'Kandy',
    address: 'Peradeniya Road, Kandy',
    price: 10000,
    roomType: 'Shared Room',
    facilities: ['Wi-Fi', 'Shared Kitchen', 'Laundry'],
    availability: 'AVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/hilltop-residence.jpg',
  },
  {
    id: 5,
    name: 'Blue Sky Boarding House',
    location: 'Gampaha',
    address: 'Yakkala, Gampaha',
    price: 20000,
    roomType: 'Single Room',
    facilities: ['Wi-Fi', 'Attached Bathroom', 'Parking', 'Study Table'],
    availability: 'AVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/blue-sky.jpg',
  },
  {
    id: 6,
    name: 'Royal Student Boarding',
    location: 'Kurunegala',
    address: 'Near Kurunegala Town',
    price: 14000,
    roomType: 'Double Room',
    facilities: ['Bed', 'Wi-Fi', 'Shared Kitchen'],
    availability: 'UNAVAILABLE',
    status: 'APPROVED',
    imageUrl: '/images/listings/royal-student.jpg',
  },
]
