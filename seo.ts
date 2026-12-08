import { RoomType } from './types';
import { ROOM_TYPES } from './constants';

export const SEO_CONFIG = {
  siteName: "Cats & Cozy",
  siteUrl: "https://www.catsandcozy.com",
  defaultImage: "/images/cozybackgroundhero.png",
  phone: "+60166093035",
  whatsapp: "60166093035",
  email: "hello@catsandcozy.com",
  address: "2C-3 Tingkat Kenari, Desaria, 11900 Bayan Lepas, Penang, Malaysia",

  pages: {
    home: {
      path: "/",
      title: "Cats & Cozy | Boutique Cat Boarding, Grooming & Adoption in Penang",
      description: "A calm boutique retreat created exclusively for cats in Bayan Lepas, Penang. Private boarding lofts from RM70/night, gentle cat grooming, and responsible adoption.",
      h1: "Boutique Cat Boarding, Grooming & Adoption in Penang"
    },
    boarding: {
      path: "/boarding",
      title: "Cat Boarding Suites | Cats & Cozy Penang",
      description: "Private cat boarding suites in Penang from RM70/night. Check-in 3:30–5:00 PM, check-out 10:00–11:30 AM. 24/7 CCTV, fresh air ventilation, and supervised playtime.",
      h1: "Cat Boarding Suites"
    },
    grooming: {
      path: "/grooming",
      title: "Cat Spa & Grooming | Cats & Cozy Penang",
      description: "Gentle feline grooming and spa rituals in Penang. Full grooming packages from RM60 with stress-conscious care.",
      h1: "Cat Spa & Grooming"
    },
    adoption: {
      path: "/adoption",
      title: "Cat Adoption | Cats & Cozy Penang",
      description: "Meet cats and kittens looking for forever homes at Cats & Cozy Penang. Thoughtful, unhurried adoption matching.",
      h1: "Cat Adoption"
    },
    about: {
      path: "/about",
      title: "Our Story | Cats & Cozy Penang (Est. 2021)",
      description: "Since 2021, Cats & Cozy has grown from a rescue promise into Penang's boutique retreat designed entirely for cats.",
      h1: "Our Origin Story"
    },
    community: {
      path: "/community",
      title: "Community & Care | Cats & Cozy Penang",
      description: "Adoption, rescue, and fostering initiatives in Penang grounded in care, patience, and responsible ownership.",
      h1: "Community & Care"
    }
  }
};

export const generateLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": SEO_CONFIG.siteName,
  "image": SEO_CONFIG.defaultImage,
  "url": SEO_CONFIG.siteUrl,
  "telephone": SEO_CONFIG.phone,
  "email": SEO_CONFIG.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2C-3 Tingkat Kenari, Desaria",
    "addressLocality": "Bayan Lepas",
    "postalCode": "11900",
    "addressRegion": "Penang",
    "addressCountry": "MY"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 5.3189,
    "longitude": 100.2738
  },
  "priceRange": "RM60 - RM150"
});

export const generateBoardingServiceSchema = (rooms: RoomType[] = ROOM_TYPES) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Cat Boarding",
  "provider": {
    "@type": "LocalBusiness",
    "name": SEO_CONFIG.siteName
  },
  "areaServed": {
    "@type": "City",
    "name": "Penang"
  },
  "offers": rooms.map((room: RoomType) => ({
    "@type": "Offer",
    "name": room.name,
    "description": room.description,
    "price": room.price,
    "priceCurrency": "MYR"
  }))
});
