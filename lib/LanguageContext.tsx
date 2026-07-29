'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'si' | 'ta';

export interface Translations {
  // Topbar & Navbar
  ntcVerified: string;
  topbarNotice: string;
  helpline: string;
  secureBooking: string;
  brandTitle: string;
  brandTagline: string;
  navHome: string;
  navRoutes: string;
  navTracking: string;
  navDelays: string;
  navFares: string;
  navTickets: string;
  navAiAssistant: string;
  bookSeatBtn: string;
  privacyPolicy: string;
  joinUs: string;
  operators: string;
  aboutUs: string;
  contactUs: string;
  active: string;
  live: string;
  themeLight: string;
  themeDark: string;

  // Hero & Search
  heroTitle: string;
  heroSubtitle: string;
  fromPlaceholder: string;
  toPlaceholder: string;
  searchBuses: string;
  allCategories: string;
  expresswayOnly: string;
  popularRoutes: string;
  verifiedSchedules: string;
  expresswayBuses: string;
  dailyPassengers: string;
  activeBusesGps: string;
  liveGpsTrack: string;
  fareCalculator: string;

  // Bus Categories & Filters
  allSchedules: string;
  expressway: string;
  intercityAc: string;
  nightSleeper: string;
  sltbNormal: string;
  semiDeluxe: string;

  // Route Card
  departure: string;
  arrival: string;
  duration: string;
  stops: string;
  farePerSeat: string;
  seatsLeft: string;
  viewTimetable: string;
  trackLive: string;
  bookNow: string;
  highwayRoute: string;

  // Modals & Drawers
  selectSeat: string;
  passengerDetails: string;
  fullName: string;
  nicPassport: string;
  phone: string;
  email: string;
  boardingPoint: string;
  dropPoint: string;
  payBookNow: string;
  bookingSuccess: string;
  myTicketsTitle: string;
  noTickets: string;
  aiAssistantTitle: string;
  aiAssistantSubtitle: string;
  typeMessage: string;
  send: string;

  // Views & Dashboards
  trackingTitle: string;
  trackingSubtitle: string;
  delaysTitle: string;
  delaysSubtitle: string;
  faresTitle: string;
  faresSubtitle: string;
  operatorsTitle: string;
  operatorsSubtitle: string;

  // Footer
  footerDesc: string;
  quickLinks: string;
  popularDestinations: string;
  contactSupport: string;
  rightsReserved: string;
  colomboFort: string;
  kandyCentral: string;
  galleFort: string;
  jaffnaCentral: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    // Topbar & Navbar
    ntcVerified: 'NTC Verified',
    topbarNotice: 'SRI LANKAN INTER PROVINCIAL BUS DETAILS',
    helpline: 'Expressway Helpline: 1969',
    secureBooking: 'Secure E-Booking',
    brandTitle: 'LankaExpress',
    brandTagline: 'Sri Lanka Bus Routes & Booking',
    navHome: 'Home',
    navRoutes: 'All Routes',
    navTracking: 'Live GPS Tracking',
    navDelays: 'Delay Alerts',
    navFares: 'Bus Fares',
    navTickets: 'My Tickets',
    navAiAssistant: 'Lanka Transit AI',
    bookSeatBtn: 'Book Seat',
    privacyPolicy: 'Privacy Policy',
    joinUs: 'Join Us',
    operators: 'Bus Operators',
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    active: 'Active',
    live: 'LIVE',
    themeLight: 'Light Mode',
    themeDark: 'Dark Mode',

    // Hero & Search
    heroTitle: 'Sri Lanka Bus Timetables, GPS Tracking & Seat Booking',
    heroSubtitle: 'Search over 450+ SLTB and Private Intercity & Expressway routes across the island.',
    fromPlaceholder: 'From (e.g. Colombo Fort)',
    toPlaceholder: 'To (e.g. Kandy, Galle, Jaffna)',
    searchBuses: 'Search Buses',
    allCategories: 'All Categories',
    expresswayOnly: 'Expressway Only',
    popularRoutes: 'Popular Routes',
    verifiedSchedules: 'Verified Routes',
    expresswayBuses: 'Expressway Buses',
    dailyPassengers: 'Daily Commuters',
    activeBusesGps: 'Active GPS Units',
    liveGpsTrack: 'Live GPS Track',
    fareCalculator: 'Fare Calculator',

    // Bus Categories & Filters
    allSchedules: 'All Schedules',
    expressway: 'Expressway Luxury',
    intercityAc: 'Intercity AC',
    nightSleeper: 'Night / Sleeper',
    sltbNormal: 'SLTB Normal',
    semiDeluxe: 'Semi Deluxe',

    // Route Card
    departure: 'Departure',
    arrival: 'Arrival',
    duration: 'Duration',
    stops: 'Stops',
    farePerSeat: 'Fare / Seat',
    seatsLeft: 'Seats Left',
    viewTimetable: 'Timetable',
    trackLive: 'Track Live',
    bookNow: 'Book Seat',
    highwayRoute: 'Highway Route',

    // Modals & Drawers
    selectSeat: 'Select Seats',
    passengerDetails: 'Passenger Info',
    fullName: 'Full Name',
    nicPassport: 'NIC / Passport No.',
    phone: 'Mobile Number',
    email: 'Email Address',
    boardingPoint: 'Boarding Halt',
    dropPoint: 'Destination Halt',
    payBookNow: 'Confirm & Pay',
    bookingSuccess: 'Booking Confirmed!',
    myTicketsTitle: 'My Booked E-Tickets',
    noTickets: 'No active tickets found. Book a seat now!',
    aiAssistantTitle: 'Lanka Transit AI Assistant',
    aiAssistantSubtitle: 'Ask in Sinhala, Tamil, or English for timetables & bus halts',
    typeMessage: 'Type your route question here...',
    send: 'Send',

    // Views & Dashboards
    trackingTitle: 'Live GPS Bus Tracking Dashboard',
    trackingSubtitle: 'Monitor real-time positions, speed, and delay estimates for active buses on Sri Lankan highways and main roads.',
    delaysTitle: 'Road Notices & Delay Alerts',
    delaysSubtitle: 'Real-time updates on highway maintenance, weather disruptions, and traffic delays.',
    faresTitle: 'NTC Official Bus Fare Directory',
    faresSubtitle: 'Calculated according to National Transport Commission (NTC) approved rate charts.',
    operatorsTitle: 'Registered Bus Operators',
    operatorsSubtitle: 'SLTB Depot Services and Licensed Private Express Bus Owners.',

    // Footer
    footerDesc: 'Official digital schedule, live tracking & online seat reservation portal for Sri Lankan bus transport.',
    quickLinks: 'Quick Links',
    popularDestinations: 'Popular Destinations',
    contactSupport: 'Contact & Support',
    rightsReserved: 'All rights reserved. National Transport Commission & SLTB Approved Partner.',
    colomboFort: 'Colombo Fort Central',
    kandyCentral: 'Kandy Goods Shed',
    galleFort: 'Galle Highway Bus Stand',
    jaffnaCentral: 'Jaffna Central Bus Stand',
  },
  si: {
    // Topbar & Navbar
    ntcVerified: 'ජා.ග.කො. අනුමතයි',
    topbarNotice: 'ජාතික අධිවේගී සහ ලං.ග.ම. අන්තර්නගර බස් ද්වාරය — සජීවී GPS ලුහුබැඳීම සක්‍රීයයි',
    helpline: 'අධිවේගී මගී සහාය: 1969',
    secureBooking: 'ආරක්ෂිත ටිකට්පත් වෙන්කිරීම',
    brandTitle: 'LankaExpress',
    brandTagline: 'ශ්‍රී ලංකා බස් කාලසටහන් සහ ආසන වෙන්කිරීම',
    navHome: 'මුල් පිටුව',
    navRoutes: 'සියලු මාර්ග',
    navTracking: 'සජීවී GPS සිතියම',
    navDelays: 'ප්‍රමාද නිවේදන',
    navFares: 'බස් ගාස්තු',
    navTickets: 'මගේ ටිකට්පත්',
    navAiAssistant: 'ලංකා Transit AI',
    bookSeatBtn: 'ආසනයක් වෙන්කරන්න',
    privacyPolicy: 'රහස්‍යතා ප්‍රතිපත්තිය',
    joinUs: 'අප හා එක්වන්න',
    operators: 'බස් රථ සමාගම්',
    aboutUs: 'අප ගැන',
    contactUs: 'සම්බන්ධ කරගන්න',
    active: 'සක්‍රීයයි',
    live: 'සජීවී',
    themeLight: 'ආලෝක ප්‍රකාරය',
    themeDark: 'අඳුරු ප්‍රකාරය',

    // Hero & Search
    heroTitle: 'ශ්‍රී ලංකාවේ බස් කාලසටහන්, සජීවී GPS සහ ආසන වෙන්කිරීම',
    heroSubtitle: 'දිවයින පුරා ලං.ග.ම. සහ පෞද්ගලික අධිවේගී බස් රථ 450+ ක කාලසටහන් සොයන්න.',
    fromPlaceholder: 'ආරම්භක ස්ථානය (උදා: කොළඹ කොටුව)',
    toPlaceholder: 'ගමනාන්තය (උදා: මහනුවර, ගාල්ල, යාපනය)',
    searchBuses: 'බස් රථ සොයන්න',
    allCategories: 'සියලු වර්ග',
    expresswayOnly: 'අධිවේගී මාර්ග පමණි',
    popularRoutes: 'ජනප්‍රිය බස් මාර්ග',
    verifiedSchedules: 'තහවුරු කළ මාර්ග',
    expresswayBuses: 'අධිවේගී බස් රථ',
    dailyPassengers: 'දෛනික මගීන්',
    activeBusesGps: 'සක්‍රීය GPS ඒකක',
    liveGpsTrack: 'සජීවී GPS බලන්න',
    fareCalculator: 'ගාස්තු ගණකය',

    // Bus Categories & Filters
    allSchedules: 'සියලු කාලසටහන්',
    expressway: 'අධිවේගී සුඛෝපභෝගී',
    intercityAc: 'අන්තර්නගර AC',
    nightSleeper: 'රාත්‍රී / නවාතැන්',
    sltbNormal: 'ලං.ග.ම. සාමාන්‍ය',
    semiDeluxe: 'අර්ධ සුඛෝපභෝගී',

    // Route Card
    departure: 'ගමන් ආරම්භය',
    arrival: 'ළඟාවීම',
    duration: 'කාලය',
    stops: 'නැවැතුම්',
    farePerSeat: 'ගාස්තුව / ආසනය',
    seatsLeft: 'ඉතිරි ආසන',
    viewTimetable: 'කාලසටහන',
    trackLive: 'සජීවීව බලන්න',
    bookNow: 'වෙන්කරන්න',
    highwayRoute: 'අධිවේගී මාර්ගය',

    // Modals & Drawers
    selectSeat: 'ආසන තෝරන්න',
    passengerDetails: 'මගී තොරතුරු',
    fullName: 'සම්පූර්ණ නම',
    nicPassport: 'ජා.හැ. අංකය / විදේශගමන් බලපත්‍රය',
    phone: 'දුරකථන අංකය',
    email: 'විද්‍යුත් තැපෑල',
    boardingPoint: 'නගින ස්ථානය',
    dropPoint: 'බසින ස්ථානය',
    payBookNow: 'තහවුරු කර ගෙවන්න',
    bookingSuccess: 'වෙන්කිරීම සාර්ථකයි!',
    myTicketsTitle: 'මගේ විද්‍යුත් ටිකට්පත්',
    noTickets: 'තවම ටිකට්පත් වෙන්කර නොමැත. දැන්ම ආසනයක් වෙන්කරන්න!',
    aiAssistantTitle: 'ලංකා Transit AI සහායක',
    aiAssistantSubtitle: 'සිංහල, දෙමළ හෝ ඉංග්‍රීසි භාෂාවෙන් බස් කාලසටහන් විමසන්න',
    typeMessage: 'ඔබගේ බස් මාර්ග ප්‍රශ්නය මෙහි ටයිප් කරන්න...',
    send: 'යවන්න',

    // Views & Dashboards
    trackingTitle: 'සජීවී GPS බස් ලුහුබැඳීමේ පුවරුව',
    trackingSubtitle: 'ශ්‍රී ලංකාවේ ප්‍රධාන මාර්ග සහ අධිවේගී මාර්ගවල ධාවනය වන බස් රථවල සජීවී පිහිටීම සහ වේගය නිරීක්ෂණය කරන්න.',
    delaysTitle: 'මාර්ග නිවේදන සහ ප්‍රමාදයන්',
    delaysSubtitle: 'අධිවේගී මාර්ග අලුත්වැඩියා, කාලගුණ තත්ත්ව සහ රථවාහන තදබද පිළිබඳ සජීවී තොරතුරු.',
    faresTitle: 'ජාතික ගමනාගමන කොමිෂන් සභා නිල බස් ගාස්තු',
    faresSubtitle: 'ජාතික ගමනාගමන කොමිෂන් සභාව (NTC) මගින් අනුමත කළ නවතම ගාස්තු සටහන්.',
    operatorsTitle: 'ලියාපදිංචි බස් රථ පාලකයින්',
    operatorsSubtitle: 'ලං.ග.ම. ඩිපෝ සේවා සහ බලපත්‍රලාභී පෞද්ගලික බස් හිමියන්.',

    // Footer
    footerDesc: 'ශ්‍රී ලංකා බස් ප්‍රවාහනය සඳහා වන නිල ඩිජිටල් කාලසටහන, සජීවී GPS සහ මාර්ගගත ආසන වෙන්කිරීමේ ද්වාරය.',
    quickLinks: 'ඉක්මන් සබැඳි',
    popularDestinations: 'ජනප්‍රිය ගමනාන්ත',
    contactSupport: 'සම්බන්ධතාව සහ සහාය',
    rightsReserved: 'සියලු හිමිකම් ඇවිරිණි. ජාතික ගමනාගමන කොමිෂන් සභාව සහ ලං.ග.ම. අනුමතයි.',
    colomboFort: 'කොළඹ කොටුව මධ්‍යම බස් නැවතුම',
    kandyCentral: 'මහනුවර ගුඩ්ස් ෂෙඩ්',
    galleFort: 'ගාල්ල අධිවේගී බස් නැවතුම',
    jaffnaCentral: 'යාපනය මධ්‍යම බස් නැවතුම',
  },
  ta: {
    // Topbar & Navbar
    ntcVerified: 'NTC அங்கீகரிக்கப்பட்டது',
    topbarNotice: 'தேசிய எக்ஸ்பிரஸ் மற்றும் SLTB நகரங்களுக்கு இடையிலான பஸ் போர்டல் — நேரலை GPS கண்காணிப்பு',
    helpline: 'நெடுஞ்சாலை உதவி எண்: 1969',
    secureBooking: 'பாதுகாப்பான ஆன்லைன் முன்பதிவு',
    brandTitle: 'LankaExpress',
    brandTagline: 'இலங்கை பஸ் நேர அட்டவணை மற்றும் ஆசன முன்பதிவு',
    navHome: 'முகப்பு',
    navRoutes: 'அனைத்து பாதைகள்',
    navTracking: 'நேரலை GPS கண்காணிப்பு',
    navDelays: 'தாமத எச்சரிக்கைகள்',
    navFares: 'பஸ் கட்டணம்',
    navTickets: 'எனது சீட்டுகள்',
    navAiAssistant: 'லங்கா டிரான்சிட் AI',
    bookSeatBtn: 'ஆசனம் முன்பதிவு செய்ய',
    privacyPolicy: 'தனியுரிமைக் கொள்கை',
    joinUs: 'எங்களுடன் இணையுங்கள்',
    operators: 'பஸ் உரிமையாளர்கள்',
    aboutUs: 'எங்களைப் பற்றி',
    contactUs: 'தொடர்பு கொள்ள',
    active: 'செயலில்',
    live: 'நேரலை',
    themeLight: 'வெளிச்சப் பயன்முறை',
    themeDark: 'இருள் பயன்முறை',

    // Hero & Search
    heroTitle: 'இலங்கை பஸ் நேர அட்டவணை, GPS கண்காணிப்பு & ஆசன முன்பதிவு',
    heroSubtitle: 'நாடு முழுவதும் 450+ SLTB மற்றும் தனியார் எக்ஸ்பிரஸ் பஸ் நேர அட்டவணைகளைத் தேடுங்கள்.',
    fromPlaceholder: 'புறப்படும் இடம் (எ.கா. கொழும்பு கோட்டை)',
    toPlaceholder: 'செல்லும் இடம் (எ.கா. கண்டி, காலி, யாழ்ப்பாணம்)',
    searchBuses: 'பஸ்களைத் தேடுங்கள்',
    allCategories: 'அனைத்து பிரிவுகளும்',
    expresswayOnly: 'நெடுஞ்சாலை மட்டும்',
    popularRoutes: 'பிரபலமான பாதைகள்',
    verifiedSchedules: 'உறுதிசெய்யப்பட்ட பாதைகள்',
    expresswayBuses: 'நெடுஞ்சாலை பஸ்கள்',
    dailyPassengers: 'தினசரி பயணிகள்',
    activeBusesGps: 'செயலில் உள்ள GPS',
    liveGpsTrack: 'நேரலை GPS',
    fareCalculator: 'கட்டணக் கணிப்பான்',

    // Bus Categories & Filters
    allSchedules: 'அனைத்து அட்டவணைகளும்',
    expressway: 'நெடுஞ்சாலை சொகுசு',
    intercityAc: 'இன்டர்சிட்டி AC',
    nightSleeper: 'இரவு சேவைகள்',
    sltbNormal: 'SLTB சாதாரண பஸ்',
    semiDeluxe: 'செமி டெலக்ஸ்',

    // Route Card
    departure: 'புறப்பாடு',
    arrival: 'வருகை',
    duration: 'பயண நேரம்',
    stops: 'நிறுத்தங்கள்',
    farePerSeat: 'கட்டணம் / ஆசனம்',
    seatsLeft: 'மீதமுள்ள ஆசனங்கள்',
    viewTimetable: 'நேர அட்டவணை',
    trackLive: 'நேரலை கண்காணிப்பு',
    bookNow: 'முன்பதிவு செய்ய',
    highwayRoute: 'நெடுஞ்சாலை பாதை',

    // Modals & Drawers
    selectSeat: 'ஆசனங்களைத் தேர்ந்தெடுக்கவும்',
    passengerDetails: 'பயணி விவரங்கள்',
    fullName: 'முழு பெயர்',
    nicPassport: 'தேசிய அடையாள அட்டை / கடவுச்சீட்டு',
    phone: 'தொலைபேசி எண்',
    email: 'மின்னஞ்சல் முகவரி',
    boardingPoint: 'ஏறும் இடம்',
    dropPoint: 'இறங்கும் இடம்',
    payBookNow: 'உறுதிசெய்து செலுத்தவும்',
    bookingSuccess: 'முன்பதிவு வெற்றிகரமாக முடிந்தது!',
    myTicketsTitle: 'எனது இ-சீட்டுகள்',
    noTickets: 'சீட்டுகள் எதுவும் கிடைக்கவில்லை. இப்போது ஆசனம் முன்பதிவு செய்யுங்கள்!',
    aiAssistantTitle: 'லங்கா டிரான்சிட் AI உதவியாளர்',
    aiAssistantSubtitle: 'சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் பஸ் நேர அட்டவணைகளைக் கேட்கலாம்',
    typeMessage: 'உங்கள் பஸ் பாதை கேள்வியை இங்கே தட்டச்சு செய்க...',
    send: 'அனுப்பு',

    // Views & Dashboards
    trackingTitle: 'நேரலை GPS பஸ் கண்காணிப்பு பலகை',
    trackingSubtitle: 'இலங்கையின் பிரதான மற்றும் நெடுஞ்சாலைகளில் இயங்கும் பஸ்களின் நேரலை இருப்பிடம் மற்றும் வேகத்தைக் கண்காணிக்கவும்.',
    delaysTitle: 'சாலை அறிவிப்புகள் & தாமத எச்சரிக்கைகள்',
    delaysSubtitle: 'நெடுஞ்சாலை பராமரிப்பு, வானிலை மற்றும் போக்குவரத்து தாமதங்கள் பற்றிய நேரலை அறிவிப்புகள்.',
    faresTitle: 'NTC அதிகாரப்பூர்வ பஸ் கட்டணப் பட்டியல்',
    faresSubtitle: 'தேசிய போக்குவரத்து ஆணைக்குழு (NTC) அங்கீகரித்த கட்டண விகிதங்கள்.',
    operatorsTitle: 'பதிவுசெய்யப்பட்ட பஸ் உரிமையாளர்கள்',
    operatorsSubtitle: 'SLTB டிப்போ சேவைகள் மற்றும் உரிமம் பெற்ற தனியார் எக்ஸ்பிரஸ் பஸ் உரிமையாளர்கள்.',

    // Footer
    footerDesc: 'இலங்கை பஸ் போக்குவரத்துக்கான அதிகாரப்பூர்வ டிஜிட்டல் அட்டவணை, நேரலை GPS மற்றும் ஆன்லைன் ஆசன முன்பதிவு தளம்.',
    quickLinks: 'விரைவு இணைப்புகள்',
    popularDestinations: 'பிரபலமான இடங்கள்',
    contactSupport: 'தொடர்பு & உதவி',
    rightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை. NTC மற்றும் SLTB அங்கீகரிக்கப்பட்டது.',
    colomboFort: 'கொழும்பு கோட்டை மத்திய பஸ் நிலையம்',
    kandyCentral: 'கண்டி குட்ஸ் ஷெட்',
    galleFort: 'காலி நெடுஞ்சாலை பஸ் நிலையம்',
    jaffnaCentral: 'யாழ்ப்பாணம் மத்திய பస్ நிலையம்',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('lanka_express_lang') as Language;
    if (savedLang && ['en', 'si', 'ta'].includes(savedLang)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('lanka_express_lang', lang);
    }
  };


  const t = (key: keyof Translations): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
