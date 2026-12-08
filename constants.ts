import { Cat, Service, Testimonial, RoomType } from './types';

export const HERO_IMAGE_URL = "/images/cozybackgroundhero.png";
export const MOBILE_HERO_IMAGE_URL = "/images/mobilehero.png";

export const CHECK_IN_WINDOW = "3:30 PM – 5:00 PM";
export const CHECK_OUT_WINDOW = "10:00 AM – 11:30 AM";
export const WHATSAPP_NUMBER = "60166093035";

export const CATS: Cat[] = [
  {
    id: 1,
    name: "Mochi",
    dateOfBirth: "2022-12-08",
    breed: "Scottish Fold",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=800",
    personality: ["Playful", "Cuddly"]
  },
  {
    id: 2,
    name: "Luna",
    dateOfBirth: "2024-06-08",
    breed: "Domestic Short Hair",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800",
    personality: ["Curious", "Energetic"]
  },
  {
    id: 3,
    name: "Garfield",
    dateOfBirth: "2019-12-08",
    breed: "Persian",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=800",
    personality: ["Lazy", "Foodie", "Chill"]
  },
  {
    id: 4,
    name: "Shadow",
    dateOfBirth: "2023-12-08",
    breed: "Bombay",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&q=80&w=800",
    personality: ["Mysterious", "Quiet"]
  },
  {
    id: 5,
    name: "Sunny",
    dateOfBirth: "2021-12-08",
    breed: "Maine Coon",
    gender: "Male",
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=800",
    personality: ["Gentle Giant", "Friendly"]
  },
  {
    id: 6,
    name: "Bella",
    dateOfBirth: "2020-12-08",
    breed: "Siamese",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&q=80&w=800",
    personality: ["Vocal", "Intelligent"]
  },
  {
    id: 7,
    name: "Oliver",
    dateOfBirth: "2024-10-08",
    breed: "Tabby",
    gender: "Male",
    image: "/images/torresboarding.webp",
    personality: ["Playful", "Tiny"]
  },
  {
    id: 8,
    name: "Cleo",
    dateOfBirth: "2017-12-08",
    breed: "Sphynx",
    gender: "Female",
    image: "https://images.unsplash.com/photo-1516280030429-27679b3dc9cf?auto=format&fit=crop&q=80&w=800",
    personality: ["Affectionate", "Warm"]
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Standard Loft",
    price: "RM70 / night",
    description: "Cozy and comfortable private loft for a peaceful night. Standard capacity: 2 cats, max: 3 cats. Additional cat: RM10 per cat.",
    icon: "bed",
    images: ["/images/standardloft.webp"]
  },
  {
    id: 2,
    title: "Deluxe Loft",
    price: "RM80 / night",
    description: "Upgraded loft with extra room to stretch and play. Standard capacity: 2 cats, max: 3 cats. Additional cat: RM10 per cat.",
    icon: "crown",
    images: ["/images/deluxeloft.webp"]
  },
  {
    id: 3,
    title: "Premium Sky Loft",
    price: "RM100 / night",
    description: "Premium vertical space for climbing lovers with natural sunlight. Standard capacity: 2 cats, max: 3 cats. Additional cat: RM10 per cat.",
    icon: "sun",
    images: [
      "/images/premiumskyloft_1.webp",
      "/images/premiumskyloft_2.webp",
      "/images/premiumskyloft_3.webp"
    ]
  }
];

export const ABOUT_GALLERY = [
  { id: 1, image: "/images/Gallery1st.jpeg" },
  { id: 2, image: "/images/sushi.png" },
  { id: 3, image: "/images/jacob.png" },
  { id: 4, image: "/images/vader.jpg" },
];

export const ROOM_TYPES: RoomType[] = [
  {
    id: 1,
    name: "Standard Loft",
    description: "Cozy private birchwood suite with climbing shelves, 24/7 CCTV, and dedicated exhaust ventilation.",
    price: 70,
    priceUnit: "per night",
    capacity: "2 cats",
    maxCapacity: "Max 3",
    standardCount: 2,
    maxCount: 3,
    badge: "Cozy Retreat",
    highlights: ["Private glass suite", "Wall climbing perches", "24/7 live CCTV"],
    images: ["/images/standardloft.webp"]
  },
  {
    id: 2,
    name: "Deluxe Loft",
    description: "Extra floor and vertical height to stretch, lounge, and play comfortably.",
    price: 80,
    priceUnit: "per night",
    capacity: "2 cats",
    maxCapacity: "Max 3",
    standardCount: 2,
    maxCount: 3,
    badge: "Most Popular",
    highlights: ["Multi-tier scratching post", "Elevated hideaway", "24/7 live CCTV"],
    images: ["/images/deluxeloft.webp"]
  },
  {
    id: 3,
    name: "Premium Sky Loft",
    description: "Sunlit window suite with high climbing bridges and bubble pod views for curious climbers.",
    price: 100,
    priceUnit: "per night",
    capacity: "2 cats",
    maxCapacity: "Max 3",
    standardCount: 2,
    maxCount: 3,
    badge: "Window View",
    highlights: ["Natural window light", "Acrylic sky capsule", "Hanging bridge"],
    images: [
      "/images/premiumskyloft_1.webp",
      "/images/premiumskyloft_2.webp",
      "/images/premiumskyloft_3.webp"
    ]
  },
  {
    id: 4,
    name: "Grand Sky Loft",
    description: "Spacious sunlit sanctuary designed for larger cat families who love vertical freedom.",
    price: 120,
    priceUnit: "per night",
    capacity: "3 cats",
    maxCapacity: "Max 4",
    standardCount: 3,
    maxCount: 4,
    badge: "Family Suite",
    highlights: ["Fits up to 4 cats", "Full-height window", "Dual lounging zones"],
    images: ["/images/grandskyloft.png"]
  },
  {
    id: 5,
    name: "Prestige Sky Loft",
    description: "Our flagship luxury suite with panoramic sunlight, wide climbing walls, and ample room for multi-cat households.",
    price: 150,
    priceUnit: "per night",
    capacity: "3 cats",
    maxCapacity: "Max 5",
    standardCount: 3,
    maxCount: 5,
    badge: "Flagship Suite",
    highlights: ["Fits up to 5 cats", "Panoramic daylight", "Premium play tower"],
    images: [
      "/images/prestigeskyloft_1.webp",
      "/images/prestigeskyloft_2.webp",
      "/images/prestigeskyloft_3.webp"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Cat Mom of 2",
    feedback: "The best place for my Mochi! She came back so happy and well-groomed. The daily updates gave me so much peace of mind.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Frequent Traveler",
    feedback: "I never worry when I travel for work. The team at Cats & Cozy treats Oliver like their own. Highly recommended!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    name: "Jessica Lee",
    role: "Regular Customer",
    feedback: "The staff are so attentive to my cat's special dietary needs. I wouldn't trust anyone else!",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
  }
];

export const FAQ_ITEMS = [
  {
    id: 1,
    question: "Do you have CCTV monitoring?",
    answer: "Yes! We have 24/7 CCTV surveillance throughout our facility for your peace of mind. You can request photo or video updates anytime to see how your furkid is doing."
  },
  {
    id: 2,
    question: "Are the cats kept in isolated spaces?",
    answer: "Absolutely. Each cat has their own private suite to ensure comfort and safety. This prevents stress from other cats and allows your furkid to relax in their own space."
  },
  {
    id: 3,
    question: "Is there a play area for cats?",
    answer: "Yes! We have dedicated cat playgrounds and enrichment areas for active play. Cats get supervised playtime to stretch, climb, and explore during their stay."
  },
  {
    id: 4,
    question: "Do you monitor food and litter habits?",
    answer: "We closely monitor each cat's eating habits and litter box usage daily. This helps us detect any health concerns early and ensures your cat is eating and eliminating normally."
  },
  {
    id: 5,
    question: "How do you maintain hygiene?",
    answer: "We follow hospital-grade cleaning and sterilization protocols. All suites, play areas, and common spaces are thoroughly sanitized daily to ensure a clean and healthy environment."
  },
  {
    id: 6,
    question: "How spacious are the boarding suites?",
    answer: "Our suites range from cozy Standard Lofts to expansive Prestige Sky Lofts. All provide ample room for cats to roam, stretch, and relax comfortably during their stay."
  },
  {
    id: 7,
    question: "Do I need to bring my own cat food?",
    answer: "Yes, we recommend bringing your cat's regular food to prevent tummy upset from diet changes; if needed, we can also provide premium dry food with NO additional charge."
  }
];

export const FACILITY_GALLERY = [
  {
    id: 1,
    image: "/images/prestigeskyloft_1.webp",
    caption: "Spacious Play & Climb Area"
  },
  {
    id: 2,
    image: "/images/standardloft.webp",
    caption: "Cozy Private Suites"
  },
  {
    id: 3,
    image: "/images/deluxeloft.webp",
    caption: "Luxury Lounging Spots"
  },
  {
    id: 4,
    image: "/images/premiumskyloft_1.webp",
    caption: "Sunlit Sky Lofts"
  }
];

export const GROOMING_GALLERY = [
  { id: 1, image: "/images/sushigrooming.png", caption: "Gentle Bathing & Spa" },
  { id: 2, image: "/images/sushigrooming4.png", caption: "Calm Handling" },
];
