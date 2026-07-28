export interface Stopover {
  city: string;
  stopName: string;
  time: string;
  stageFareLKR: number;
}

export interface TrackingInfo {
  speedKmH: number;
  currentLocationName: string;
  nextStopName: string;
  etaNextStop: string;
  distanceRemainingKm: number;
  distanceCoveredKm: number;
  temperatureC: number;
  progressPercent: number;
  lat: number;
  lng: number;
  routePath: Array<{ name: string; lat: number; lng: number }>;
}

export interface BusRoute {
  id: string;
  routeNumber: string;
  title: string;
  fromCity: string;
  toCity: string;
  fromTerminal: string;
  toTerminal: string;
  category: 'highway' | 'intercity' | 'semi_deluxe' | 'sltb_normal';
  operator: string;
  operatorType: 'SLTB' | 'Private';
  busNumber: string;
  busModel: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  priceLKR: number;
  highway: boolean;
  rating: number;
  totalReviews: number;
  amenities: string[];
  totalSeats: number;
  availableSeats: number;
  bookedSeatNumbers: number[];
  isLiveTracked: boolean;
  currentStatus: 'On Time' | 'Delayed 10m' | 'Delayed 15m' | 'Delayed 25m' | 'Approaching Terminal' | 'In Transit' | string;
  delayReason?: string;
  stops: Stopover[];
  trackingInfo: TrackingInfo;
}

export interface DelayNotification {
  id: string;
  routeNumber: string;
  routeName: string;
  severity: 'info' | 'warning' | 'critical';
  delayMinutes: number;
  reason: string;
  affectedArea: string;
  reportedTime: string;
  status: 'Active' | 'Investigating' | 'Resolved';
}

export interface TicketBooking {
  bookingId: string;
  passengerName: string;
  nicOrPassport: string;
  phone: string;
  email: string;
  routeId: string;
  routeNumber: string;
  routeName: string;
  fromCity: string;
  toCity: string;
  fromTerminal: string;
  toTerminal: string;
  travelDate: string;
  departureTime: string;
  arrivalTime: string;
  busNumber: string;
  busModel: string;
  operator: string;
  seats: number[];
  totalAmountLKR: number;
  paymentMethod: string;
  status: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  qrCodeData: string;
  bookedAt: string;
}

export const SRI_LANKA_CITIES = [
  'Colombo',
  'Kandy',
  'Galle',
  'Matara',
  'Jaffna',
  'Trincomalee',
  'Badulla',
  'Nuwara Eliya',
  'Anuradhapura',
  'Kurunegala',
  'Negombo',
  'Dambulla',
  'Polonnaruwa',
  'Hambantota',
  'Puttalam',
  'Ratnapura',
  'Batticaloa',
];

export const BUS_CATEGORIES = [
  { id: 'all', label: 'All Bus Types' },
  { id: 'highway', label: 'Highway Express (E-01/E-03/E-04)' },
  { id: 'intercity', label: 'Intercity Super Luxury AC' },
  { id: 'semi_deluxe', label: 'Semi Deluxe Express' },
  { id: 'sltb_normal', label: 'SLTB / CTB Normal Service' },
];

export const SAMPLE_BUS_ROUTES: BusRoute[] = [
  {
    id: 'route-ex01-01',
    routeNumber: 'EX 1-01',
    title: 'Makumbura ↔ Galle Southern Expressway Express',
    fromCity: 'Colombo',
    toCity: 'Galle',
    fromTerminal: 'Makumbura Multimodal Center (Kottawa)',
    toTerminal: 'Galle Fort Central Bus Terminal',
    category: 'highway',
    operator: 'Southern Expressway Transit',
    operatorType: 'Private',
    busNumber: 'WP ND-8842',
    busModel: 'Volvo B7R Luxury Coach',
    departureTime: '06:30 AM',
    arrivalTime: '07:45 AM',
    duration: '1h 15m',
    durationMinutes: 75,
    priceLKR: 1450,
    highway: true,
    rating: 4.9,
    totalReviews: 328,
    amenities: ['Air Conditioning', 'Wi-Fi', 'USB Charging', 'Reclining Seats', 'Reading Light', 'Luggage Bay'],
    totalSeats: 45,
    availableSeats: 16,
    bookedSeatNumbers: [1, 2, 5, 6, 9, 10, 14, 15, 20, 21, 22, 23, 28, 29, 30, 31, 35, 36, 40, 41, 42, 43, 44, 45],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Makumbura Multimodal Center', time: '06:30 AM', stageFareLKR: 0 },
      { city: 'Dodangoda', stopName: 'Dodangoda Interchange', time: '07:05 AM', stageFareLKR: 850 },
      { city: 'Kurundugaha', stopName: 'Kurundugahahetekma Interchange', time: '07:25 AM', stageFareLKR: 1200 },
      { city: 'Galle', stopName: 'Galle Central Terminal', time: '07:45 AM', stageFareLKR: 1450 },
    ],
    trackingInfo: {
      speedKmH: 88,
      currentLocationName: 'Passing Dodangoda Interchange (E01 Expressway)',
      nextStopName: 'Kurundugahahetekma Interchange',
      etaNextStop: '07:23 AM (in 12 mins)',
      distanceRemainingKm: 42,
      distanceCoveredKm: 76,
      temperatureC: 21,
      progressPercent: 64,
      lat: 6.5412,
      lng: 80.0125,
      routePath: [
        { name: 'Makumbura MMC', lat: 6.8415, lng: 79.9678 },
        { name: 'Dodangoda Interchange', lat: 6.5412, lng: 80.0125 },
        { name: 'Kurundugaha Interchange', lat: 6.2789, lng: 80.1254 },
        { name: 'Galle Terminal', lat: 6.0329, lng: 80.2168 },
      ],
    },
  },
  {
    id: 'route-ex01-02',
    routeNumber: 'EX 1-02',
    title: 'Makumbura ↔ Matara Southern Expressway Super Luxury',
    fromCity: 'Colombo',
    toCity: 'Matara',
    fromTerminal: 'Makumbura Multimodal Center (Kottawa)',
    toTerminal: 'Matara Fort Bus Stand',
    category: 'highway',
    operator: 'Ruhunu Highway Express',
    operatorType: 'Private',
    busNumber: 'WP NC-9012',
    busModel: 'Yutong ZK6122H Super Luxury',
    departureTime: '07:15 AM',
    arrivalTime: '08:45 AM',
    duration: '1h 30m',
    durationMinutes: 90,
    priceLKR: 1680,
    highway: true,
    rating: 4.8,
    totalReviews: 214,
    amenities: ['Air Conditioning', 'Wi-Fi', 'USB Charging', 'Reclining Seats', 'Entertainment TV', 'Luggage Bay'],
    totalSeats: 45,
    availableSeats: 12,
    bookedSeatNumbers: [3, 4, 7, 8, 11, 12, 16, 17, 18, 19, 24, 25, 26, 27, 32, 33, 34, 37, 38, 39],
    isLiveTracked: true,
    currentStatus: 'In Transit',
    stops: [
      { city: 'Colombo', stopName: 'Makumbura MMC', time: '07:15 AM', stageFareLKR: 0 },
      { city: 'Galle', stopName: 'Pinwatta Interchange', time: '08:15 AM', stageFareLKR: 1450 },
      { city: 'Godagama', stopName: 'Godagama Exit Terminal', time: '08:35 AM', stageFareLKR: 1600 },
      { city: 'Matara', stopName: 'Matara Bus Stand', time: '08:45 AM', stageFareLKR: 1680 },
    ],
    trackingInfo: {
      speedKmH: 92,
      currentLocationName: 'Cruising near Welipenna Service Area (KM 44)',
      nextStopName: 'Pinwatta / Galle Exit',
      etaNextStop: '08:12 AM',
      distanceRemainingKm: 65,
      distanceCoveredKm: 85,
      temperatureC: 22,
      progressPercent: 57,
      lat: 6.4215,
      lng: 80.0821,
      routePath: [
        { name: 'Makumbura MMC', lat: 6.8415, lng: 79.9678 },
        { name: 'Welipenna Service Area', lat: 6.4215, lng: 80.0821 },
        { name: 'Galle Exit', lat: 6.0329, lng: 80.2168 },
        { name: 'Matara Stand', lat: 5.9496, lng: 80.5353 },
      ],
    },
  },
  {
    id: 'route-01-01',
    routeNumber: 'Route 01',
    title: 'Colombo Fort ↔ Kandy Intercity AC Express',
    fromCity: 'Colombo',
    toCity: 'Kandy',
    fromTerminal: 'Colombo Fort Bastian Mawatha Stand',
    toTerminal: 'Kandy Goods Shed Bus Stand',
    category: 'intercity',
    operator: 'Sri Lanka Transport Board (SLTB Central)',
    operatorType: 'SLTB',
    busNumber: 'NA-4512',
    busModel: 'Ashok Leyland Viking AC Express',
    departureTime: '07:30 AM',
    arrivalTime: '10:45 AM',
    duration: '3h 15m',
    durationMinutes: 195,
    priceLKR: 980,
    highway: false,
    rating: 4.7,
    totalReviews: 512,
    amenities: ['Air Conditioning', 'Adjustable Seats', 'Luggage Bay', 'Reading Lights'],
    totalSeats: 42,
    availableSeats: 8,
    bookedSeatNumbers: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 15, 16, 17, 18, 20, 21, 22, 23, 25, 26, 27, 28, 30, 31, 32, 33, 35, 36, 37, 38, 40, 41, 42],
    isLiveTracked: true,
    currentStatus: 'Delayed 15m',
    delayReason: 'Slow traffic crawl near Kadugannawa Pass incline',
    stops: [
      { city: 'Colombo', stopName: 'Bastian Mawatha Stand', time: '07:30 AM', stageFareLKR: 0 },
      { city: 'Kiribathgoda', stopName: 'Kiribathgoda Junction', time: '08:00 AM', stageFareLKR: 120 },
      { city: 'Nittambuwa', stopName: 'Nittambuwa Town', time: '08:40 AM', stageFareLKR: 320 },
      { city: 'Warakapola', stopName: 'Warakapola Stand', time: '09:10 AM', stageFareLKR: 480 },
      { city: 'Kegalle', stopName: 'Kegalle Main Bus Stand', time: '09:45 AM', stageFareLKR: 650 },
      { city: 'Mawanella', stopName: 'Mawanella Town', time: '10:15 AM', stageFareLKR: 780 },
      { city: 'Kandy', stopName: 'Goods Shed Bus Stand', time: '11:00 AM', stageFareLKR: 980 },
    ],
    trackingInfo: {
      speedKmH: 34,
      currentLocationName: 'Climbing Kadugannawa Pass (Incline Section)',
      nextStopName: 'Peradeniya Junction',
      etaNextStop: '10:40 AM',
      distanceRemainingKm: 18,
      distanceCoveredKm: 97,
      temperatureC: 24,
      progressPercent: 84,
      lat: 7.2589,
      lng: 80.5214,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Warakapola', lat: 7.2251, lng: 80.1982 },
        { name: 'Kegalle', lat: 7.2514, lng: 80.3462 },
        { name: 'Kadugannawa', lat: 7.2589, lng: 80.5214 },
        { name: 'Kandy Goods Shed', lat: 7.2906, lng: 80.6337 },
      ],
    },
  },
  {
    id: 'route-15-01',
    routeNumber: 'Route 15-1',
    title: 'Colombo Fort ↔ Jaffna Super Luxury Night Express',
    fromCity: 'Colombo',
    toCity: 'Jaffna',
    fromTerminal: 'Bastian Mawatha Terminal Stand 06',
    toTerminal: 'Jaffna Central Bus Station',
    category: 'highway',
    operator: 'Northern Highway Express Lines',
    operatorType: 'Private',
    busNumber: 'WP NB-7721',
    busModel: 'Volvo B11R Multi-Axle Luxury Sleeper-Seater',
    departureTime: '08:30 PM',
    arrivalTime: '04:15 AM',
    duration: '7h 45m',
    durationMinutes: 465,
    priceLKR: 3200,
    highway: true,
    rating: 4.95,
    totalReviews: 640,
    amenities: ['Air Conditioning', 'Wi-Fi', 'USB Charging Ports', 'Reclining Premium Seats', 'Blanket & Pillow', 'Reading Light', 'Water Bottle'],
    totalSeats: 40,
    availableSeats: 22,
    bookedSeatNumbers: [1, 2, 7, 8, 13, 14, 19, 20, 25, 26, 31, 32, 37, 38, 39, 40, 3, 4],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Bastian Mawatha', time: '08:30 PM', stageFareLKR: 0 },
      { city: 'Kurunegala', stopName: 'Kurunegala Expressway Exit', time: '09:45 PM', stageFareLKR: 850 },
      { city: 'Anuradhapura', stopName: 'New Town Bypass', time: '11:45 PM', stageFareLKR: 1800 },
      { city: 'Vavuniya', stopName: 'Vavuniya Bus Stand', time: '01:30 AM', stageFareLKR: 2400 },
      { city: 'Kilinochchi', stopName: 'Kilinochchi Town', time: '03:00 AM', stageFareLKR: 2850 },
      { city: 'Jaffna', stopName: 'Jaffna Central Station', time: '04:15 AM', stageFareLKR: 3200 },
    ],
    trackingInfo: {
      speedKmH: 78,
      currentLocationName: 'Cruising A9 Highway near Medawachchiya',
      nextStopName: 'Vavuniya Bus Stand',
      etaNextStop: '01:25 AM',
      distanceRemainingKm: 180,
      distanceCoveredKm: 215,
      temperatureC: 20,
      progressPercent: 54,
      lat: 8.5412,
      lng: 80.4851,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Kurunegala', lat: 7.4863, lng: 80.3623 },
        { name: 'Anuradhapura', lat: 8.3114, lng: 80.4037 },
        { name: 'Vavuniya', lat: 8.7514, lng: 80.4971 },
        { name: 'Jaffna', lat: 9.6615, lng: 80.0255 },
      ],
    },
  },
  {
    id: 'route-79-01',
    routeNumber: 'Route 79',
    title: 'Colombo Fort ↔ Nuwara Eliya Hill Country Luxury',
    fromCity: 'Colombo',
    toCity: 'Nuwara Eliya',
    fromTerminal: 'Colombo Fort Central Bus Stand',
    toTerminal: 'Nuwara Eliya Town Bus Stand',
    category: 'intercity',
    operator: 'Hill Country Express Transit',
    operatorType: 'Private',
    busNumber: 'WP NC-3341',
    busModel: 'Isuzu Journey AC Hill Specialist',
    departureTime: '06:00 AM',
    arrivalTime: '11:30 AM',
    duration: '5h 30m',
    durationMinutes: 330,
    priceLKR: 1850,
    highway: false,
    rating: 4.85,
    totalReviews: 189,
    amenities: ['Air Conditioning', 'Panoramic Windows', 'Comfort Recliners', 'Luggage Bay'],
    totalSeats: 36,
    availableSeats: 14,
    bookedSeatNumbers: [1, 2, 5, 6, 11, 12, 15, 16, 21, 22, 25, 26, 31, 32, 35, 36, 10, 14, 18, 20, 24, 28],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Fort Stand', time: '06:00 AM', stageFareLKR: 0 },
      { city: 'Avissawella', stopName: 'Avissawella Bus Stand', time: '07:15 AM', stageFareLKR: 420 },
      { city: 'Ginigathena', stopName: 'Ginigathena Pass', time: '08:45 AM', stageFareLKR: 950 },
      { city: 'Hatton', stopName: 'Hatton Central Stand', time: '09:45 AM', stageFareLKR: 1350 },
      { city: 'Nanu Oya', stopName: 'Nanu Oya Railway Junction', time: '11:00 AM', stageFareLKR: 1720 },
      { city: 'Nuwara Eliya', stopName: 'Nuwara Eliya Town', time: '11:30 AM', stageFareLKR: 1850 },
    ],
    trackingInfo: {
      speedKmH: 42,
      currentLocationName: 'Winding through tea slopes near Ginigathena',
      nextStopName: 'Hatton Central Stand',
      etaNextStop: '09:40 AM',
      distanceRemainingKm: 62,
      distanceCoveredKm: 118,
      temperatureC: 18,
      progressPercent: 65,
      lat: 6.9854,
      lng: 80.4821,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Avissawella', lat: 6.9531, lng: 80.2034 },
        { name: 'Ginigathena', lat: 6.9854, lng: 80.4821 },
        { name: 'Nuwara Eliya', lat: 6.9497, lng: 80.7891 },
      ],
    },
  },
  {
    id: 'route-49-01',
    routeNumber: 'Route 49',
    title: 'Kandy ↔ Trincomalee Express AC',
    fromCity: 'Kandy',
    toCity: 'Trincomalee',
    fromTerminal: 'Kandy Clock Tower Stand',
    toTerminal: 'Trincomalee Bus Terminal',
    category: 'semi_deluxe',
    operator: 'Eastern Express Lines',
    operatorType: 'Private',
    busNumber: 'CP ND-1029',
    busModel: 'Lanka Ashok Leyland Viking Semi-AC',
    departureTime: '08:00 AM',
    arrivalTime: '01:15 PM',
    duration: '5h 15m',
    durationMinutes: 315,
    priceLKR: 1350,
    highway: false,
    rating: 4.6,
    totalReviews: 142,
    amenities: ['Air Conditioning', 'Curtain Blinds', 'Audio Music', 'Luggage Compartment'],
    totalSeats: 48,
    availableSeats: 19,
    bookedSeatNumbers: [1, 2, 3, 4, 9, 10, 15, 16, 21, 22, 27, 28, 33, 34, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 5, 6, 7, 8, 11],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Kandy', stopName: 'Clock Tower Stand', time: '08:00 AM', stageFareLKR: 0 },
      { city: 'Matale', stopName: 'Matale Bus Stand', time: '08:45 AM', stageFareLKR: 280 },
      { city: 'Dambulla', stopName: 'Dambulla Clock Tower', time: '09:50 AM', stageFareLKR: 600 },
      { city: 'Habarana', stopName: 'Habarana Junction', time: '10:35 AM', stageFareLKR: 820 },
      { city: 'Kantale', stopName: 'Kantale Town', time: '11:55 AM', stageFareLKR: 1100 },
      { city: 'Trincomalee', stopName: 'Trincomalee Terminal', time: '01:15 PM', stageFareLKR: 1350 },
    ],
    trackingInfo: {
      speedKmH: 68,
      currentLocationName: 'Passing Habarana Elephant Corridor',
      nextStopName: 'Kantale Town',
      etaNextStop: '11:50 AM',
      distanceRemainingKm: 85,
      distanceCoveredKm: 122,
      temperatureC: 25,
      progressPercent: 59,
      lat: 8.0351,
      lng: 80.7512,
      routePath: [
        { name: 'Kandy', lat: 7.2906, lng: 80.6337 },
        { name: 'Dambulla', lat: 7.8742, lng: 80.6511 },
        { name: 'Habarana', lat: 8.0351, lng: 80.7512 },
        { name: 'Trincomalee', lat: 8.5874, lng: 81.2152 },
      ],
    },
  },
  {
    id: 'route-ex03-01',
    routeNumber: 'EX 3-01',
    title: 'Colombo Fort ↔ Katunayake BIA Airport Express',
    fromCity: 'Colombo',
    toCity: 'Negombo',
    fromTerminal: 'Colombo Fort Central Bus Stand',
    toTerminal: 'Katunayake Airport Bus Stand',
    category: 'highway',
    operator: 'Airport Expressway Shuttle',
    operatorType: 'SLTB',
    busNumber: 'WP ND-1188',
    busModel: 'Golden Dragon AC Airport Express',
    departureTime: '09:00 AM',
    arrivalTime: '09:35 AM',
    duration: '35m',
    durationMinutes: 35,
    priceLKR: 650,
    highway: true,
    rating: 4.9,
    totalReviews: 890,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Luggage Racks', 'USB Charging'],
    totalSeats: 35,
    availableSeats: 21,
    bookedSeatNumbers: [1, 2, 3, 4, 10, 11, 12, 13, 20, 21, 22, 23, 30, 31],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Fort Central Stand', time: '09:00 AM', stageFareLKR: 0 },
      { city: 'Peliyagoda', stopName: 'Expressway Interchange', time: '09:10 AM', stageFareLKR: 300 },
      { city: 'Katunayake', stopName: 'BIA Departure Terminal', time: '09:35 AM', stageFareLKR: 650 },
    ],
    trackingInfo: {
      speedKmH: 95,
      currentLocationName: 'Cruising Katunayake Expressway (E03)',
      nextStopName: 'BIA Departure Terminal',
      etaNextStop: '09:33 AM',
      distanceRemainingKm: 8,
      distanceCoveredKm: 24,
      temperatureC: 22,
      progressPercent: 75,
      lat: 7.1512,
      lng: 79.8821,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Katunayake Exp', lat: 7.1512, lng: 79.8821 },
        { name: 'BIA Airport', lat: 7.1808, lng: 79.8841 },
      ],
    },
  },
  {
    id: 'route-99-01',
    routeNumber: 'Route 99',
    title: 'Colombo Fort ↔ Badulla Central Express',
    fromCity: 'Colombo',
    toCity: 'Badulla',
    fromTerminal: 'Colombo Fort Stand 02',
    toTerminal: 'Badulla Main Terminal',
    category: 'intercity',
    operator: 'Uva Provincial Transit',
    operatorType: 'Private',
    busNumber: 'UP NC-8812',
    busModel: 'Yutong ZK AC Coach',
    departureTime: '06:45 AM',
    arrivalTime: '01:30 PM',
    duration: '6h 45m',
    durationMinutes: 405,
    priceLKR: 2400,
    highway: false,
    rating: 4.75,
    totalReviews: 290,
    amenities: ['Air Conditioning', 'Reclining Seats', 'Audio System', 'Luggage Bay'],
    totalSeats: 45,
    availableSeats: 15,
    bookedSeatNumbers: [1, 2, 5, 6, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 29, 30, 33, 34, 37, 38, 41, 42, 43, 44, 45, 3, 4, 7, 8, 11],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Fort Stand', time: '06:45 AM', stageFareLKR: 0 },
      { city: 'Ratnapura', stopName: 'Ratnapura New Town Stand', time: '08:45 AM', stageFareLKR: 780 },
      { city: 'Balangoda', stopName: 'Balangoda Stand', time: '10:00 AM', stageFareLKR: 1200 },
      { city: 'Haputale', stopName: 'Haputale Railway Gap', time: '11:45 AM', stageFareLKR: 1850 },
      { city: 'Bandarawela', stopName: 'Bandarawela Stand', time: '12:30 PM', stageFareLKR: 2100 },
      { city: 'Badulla', stopName: 'Badulla Main Stand', time: '01:30 PM', stageFareLKR: 2400 },
    ],
    trackingInfo: {
      speedKmH: 52,
      currentLocationName: 'Climbing Haputale Gap Road',
      nextStopName: 'Bandarawela Stand',
      etaNextStop: '12:25 PM',
      distanceRemainingKm: 42,
      distanceCoveredKm: 188,
      temperatureC: 19,
      progressPercent: 81,
      lat: 6.7681,
      lng: 80.9521,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Ratnapura', lat: 6.6828, lng: 80.3992 },
        { name: 'Haputale', lat: 6.7681, lng: 80.9521 },
        { name: 'Badulla', lat: 6.9897, lng: 81.0557 },
      ],
    },
  },
  {
    id: 'route-02-01',
    routeNumber: 'Route 02',
    title: 'Colombo Fort ↔ Galle SLTB Coastal Normal',
    fromCity: 'Colombo',
    toCity: 'Galle',
    fromTerminal: 'Bastian Mawatha Stand 01',
    toTerminal: 'Galle Central Bus Stand',
    category: 'sltb_normal',
    operator: 'Sri Lanka Transport Board (Southern Regional)',
    operatorType: 'SLTB',
    busNumber: 'WP NA-1092',
    busModel: 'Lanka Ashok Leyland Viking Red Bus',
    departureTime: '08:15 AM',
    arrivalTime: '11:45 AM',
    duration: '3h 30m',
    durationMinutes: 210,
    priceLKR: 580,
    highway: false,
    rating: 4.4,
    totalReviews: 310,
    amenities: ['Open Windows', 'Luggage Racks', 'FM Radio'],
    totalSeats: 52,
    availableSeats: 25,
    bookedSeatNumbers: [1, 2, 3, 4, 10, 11, 12, 13, 20, 21, 22, 23, 30, 31, 32, 33, 40, 41, 42, 43, 50, 51, 52, 5, 6, 7, 8],
    isLiveTracked: true,
    currentStatus: 'On Time',
    stops: [
      { city: 'Colombo', stopName: 'Bastian Mawatha', time: '08:15 AM', stageFareLKR: 0 },
      { city: 'Panadura', stopName: 'Panadura Town', time: '09:05 AM', stageFareLKR: 140 },
      { city: 'Kalutara', stopName: 'Kalutara Bodhiya Junction', time: '09:40 AM', stageFareLKR: 220 },
      { city: 'Aluthgama', stopName: 'Aluthgama Stand', time: '10:20 AM', stageFareLKR: 340 },
      { city: 'Ambalangoda', stopName: 'Ambalangoda Central', time: '11:00 AM', stageFareLKR: 460 },
      { city: 'Galle', stopName: 'Galle Main Terminal', time: '11:45 AM', stageFareLKR: 580 },
    ],
    trackingInfo: {
      speedKmH: 48,
      currentLocationName: 'Cruising A2 Coastal Road near Ambalangoda',
      nextStopName: 'Hikkaduwa Clock Tower',
      etaNextStop: '11:18 AM',
      distanceRemainingKm: 28,
      distanceCoveredKm: 88,
      temperatureC: 28,
      progressPercent: 76,
      lat: 6.2341,
      lng: 80.0521,
      routePath: [
        { name: 'Colombo Fort', lat: 6.9344, lng: 79.8521 },
        { name: 'Kalutara', lat: 6.5854, lng: 79.9607 },
        { name: 'Ambalangoda', lat: 6.2341, lng: 80.0521 },
        { name: 'Galle Terminal', lat: 6.0329, lng: 80.2168 },
      ],
    },
  },
];

export const INITIAL_DELAY_NOTIFICATIONS: DelayNotification[] = [
  {
    id: 'delay-101',
    routeNumber: 'Route 01',
    routeName: 'Colombo Fort ↔ Kandy Intercity',
    severity: 'warning',
    delayMinutes: 15,
    reason: 'Heavy morning congestion along Kadugannawa Pass incline & roadwork near Peradeniya.',
    affectedArea: 'Kadugannawa - Peradeniya (A1 Road)',
    reportedTime: '10 mins ago',
    status: 'Active',
  },
  {
    id: 'delay-102',
    routeNumber: 'EX 1-05',
    routeName: 'Makumbura ↔ Galle Expressway',
    severity: 'info',
    delayMinutes: 10,
    reason: 'Temporary lane restriction near Welipenna Service Area (KM 44) due to maintenance.',
    affectedArea: 'Southern Expressway E01',
    reportedTime: '25 mins ago',
    status: 'Active',
  },
  {
    id: 'delay-103',
    routeNumber: 'Route 15-1',
    routeName: 'Colombo ↔ Jaffna Express',
    severity: 'critical',
    delayMinutes: 30,
    reason: 'Torrential rain and reduced visibility between Medawachchiya and Vavuniya.',
    affectedArea: 'Northern Line A9 Trunk Road',
    reportedTime: '1 hour ago',
    status: 'Investigating',
  },
];

export const HIGHWAY_EXPRESSWAY_LIST = [
  { name: 'E01 Southern Expressway', code: 'E01', speedLimit: '100 km/h', lengthKm: 222, status: 'Normal Flow' },
  { name: 'E03 Katunayake Expressway', code: 'E03', speedLimit: '100 km/h', lengthKm: 26, status: 'Clear & Smooth' },
  { name: 'E04 Central Expressway', code: 'E04', speedLimit: '100 km/h', lengthKm: 41, status: 'Light Traffic' },
  { name: 'A1 Trunk Road (Colombo - Kandy)', code: 'A1', speedLimit: '60 km/h', lengthKm: 115, status: '15m Delay (Kadugannawa)' },
  { name: 'A9 Trunk Road (Kandy - Jaffna)', code: 'A9', speedLimit: '70 km/h', lengthKm: 321, status: 'Rain Caution' },
];
