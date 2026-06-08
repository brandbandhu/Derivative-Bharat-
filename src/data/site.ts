import heroTaj from "@/assets/hero-taj.jpg";
import heroHampi from "@/assets/hero-hampi.jpg";
import heroJaipur from "@/assets/hero-jaipur.jpg";
import heroVaranasi from "@/assets/hero-varanasi.jpg";
import heroAjanta from "@/assets/hero-ajanta.jpg";

// Unsplash royalty-free imagery (heritage India)
const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const heroSlides = [
  { src: heroTaj, title: "Taj Mahal, Agra", caption: "An eternal monument of love" },
  { src: heroHampi, title: "Hampi, Karnataka", caption: "The lost empire of Vijayanagara" },
  { src: heroJaipur, title: "Jaipur, Rajasthan", caption: "The royal Pink City" },
  { src: heroVaranasi, title: "Varanasi, UP", caption: "The eternal city of ghats" },
  { src: heroAjanta, title: "Ajanta & Ellora", caption: "Rock-cut marvels of India" },
];

export type Destination = {
  slug: string;
  name: string;
  region: "North" | "South" | "West" | "Central";
  category: "Forts & Palaces" | "Ancient Temples" | "Caves & Monuments" | "Spiritual Heritage";
  state: string;
  duration: string;
  bestTime: string;
  description: string;
  image: string;
};

export const destinations: Destination[] = [
  {
    slug: "hampi",
    name: "Hampi",
    region: "South",
    category: "Ancient Temples",
    state: "Karnataka",
    duration: "3 Days",
    bestTime: "Oct – Feb",
    description: "Walk among the boulder-strewn ruins of the mighty Vijayanagara Empire.",
    image: U("1564507592333-c60657eea523"),
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    region: "North",
    category: "Forts & Palaces",
    state: "Rajasthan",
    duration: "4 Days",
    bestTime: "Nov – Mar",
    description: "The Pink City of palaces, bazaars and majestic Rajput forts.",
    image: U("1599661046289-e31897846e41"),
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    region: "West",
    category: "Forts & Palaces",
    state: "Rajasthan",
    duration: "4 Days",
    bestTime: "Sep – Mar",
    description: "Lake palaces, Mewar grandeur and the romance of royal Rajasthan.",
    image: U("1568571780765-9276ac8b75a2"),
  },
  {
    slug: "agra",
    name: "Agra",
    region: "North",
    category: "Forts & Palaces",
    state: "Uttar Pradesh",
    duration: "2 Days",
    bestTime: "Oct – Mar",
    description: "Home to the eternal Taj Mahal and the mighty Agra Fort.",
    image: U("1564507592333-c60657eea523"),
  },
  {
    slug: "delhi",
    name: "Delhi",
    region: "North",
    category: "Forts & Palaces",
    state: "Delhi",
    duration: "3 Days",
    bestTime: "Oct – Mar",
    description: "Seven cities layered into one — Mughal, Sultanate, Colonial.",
    image: U("1587474260584-136574528ed5"),
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    region: "North",
    category: "Spiritual Heritage",
    state: "Uttar Pradesh",
    duration: "3 Days",
    bestTime: "Oct – Mar",
    description: "The world's oldest living city — ghats, temples and aarti.",
    image: U("1561361513-2d000a50f0dc"),
  },
  {
    slug: "khajuraho",
    name: "Khajuraho",
    region: "Central",
    category: "Ancient Temples",
    state: "Madhya Pradesh",
    duration: "2 Days",
    bestTime: "Oct – Mar",
    description: "Chandela-era temples renowned for breathtaking stone sculpture.",
    image: U("1582510003544-4d00b7f74220"),
  },
  {
    slug: "ajanta-ellora",
    name: "Ajanta & Ellora",
    region: "West",
    category: "Caves & Monuments",
    state: "Maharashtra",
    duration: "2 Days",
    bestTime: "Nov – Feb",
    description: "Rock-cut Buddhist, Hindu and Jain marvels carved over centuries.",
    image: U("1599661046289-e31897846e41"),
  },
  {
    slug: "mysore",
    name: "Mysore",
    region: "South",
    category: "Forts & Palaces",
    state: "Karnataka",
    duration: "2 Days",
    bestTime: "Oct – Mar",
    description: "The Wodeyar palace city of grand architecture and silk.",
    image: U("1580891034037-c50e8d36c6e0"),
  },
  {
    slug: "jodhpur",
    name: "Jodhpur",
    region: "West",
    category: "Forts & Palaces",
    state: "Rajasthan",
    duration: "3 Days",
    bestTime: "Oct – Mar",
    description: "The Blue City under the watch of Mehrangarh Fort.",
    image: U("1599661046289-e31897846e41"),
  },
  {
    slug: "mahabalipuram",
    name: "Mahabalipuram",
    region: "South",
    category: "Ancient Temples",
    state: "Tamil Nadu",
    duration: "2 Days",
    bestTime: "Nov – Feb",
    description: "Pallava shore temples and rock-cut UNESCO heritage.",
    image: U("1582510003544-4d00b7f74220"),
  },
  {
    slug: "konark",
    name: "Konark",
    region: "Central",
    category: "Ancient Temples",
    state: "Odisha",
    duration: "2 Days",
    bestTime: "Oct – Mar",
    description: "The 13th-century Sun Temple — a stone chariot of the gods.",
    image: U("1561361513-2d000a50f0dc"),
  },
  {
    slug: "sanchi",
    name: "Sanchi",
    region: "Central",
    category: "Caves & Monuments",
    state: "Madhya Pradesh",
    duration: "1 Day",
    bestTime: "Oct – Mar",
    description: "Ashoka's great stupa — a cornerstone of Buddhist heritage.",
    image: U("1587474260584-136574528ed5"),
  },
  {
    slug: "fatehpur-sikri",
    name: "Fatehpur Sikri",
    region: "North",
    category: "Forts & Palaces",
    state: "Uttar Pradesh",
    duration: "1 Day",
    bestTime: "Oct – Mar",
    description: "Akbar's ghost capital in red sandstone — a Mughal dream.",
    image: U("1564507592333-c60657eea523"),
  },
];

export type Package = {
  slug: string;
  name: string;
  destination: string;
  duration: string;
  price: string;
  image: string;
  highlights: string[];
  inclusions: string[];
};

export const packages: Package[] = [
  {
    slug: "hampi-heritage",
    name: "Hampi Heritage Tour",
    destination: "Hampi, Karnataka",
    duration: "3 Days / 2 Nights",
    price: "₹14,999",
    image: U("1564507592333-c60657eea523"),
    highlights: ["Virupaksha Temple", "Vittala Stone Chariot", "Sunset at Matanga Hill"],
    inclusions: ["Stay", "Breakfast & Dinner", "Heritage Guide", "AC Transport"],
  },
  {
    slug: "jaipur-royal",
    name: "Jaipur Royal Heritage Tour",
    destination: "Jaipur, Rajasthan",
    duration: "4 Days / 3 Nights",
    price: "₹19,499",
    image: U("1599661046289-e31897846e41"),
    highlights: ["Amber Fort", "City Palace", "Hawa Mahal", "Jantar Mantar"],
    inclusions: ["Heritage Hotel", "All Meals", "Guide", "Transfers"],
  },
  {
    slug: "agra-delhi",
    name: "Agra & Delhi Historical Tour",
    destination: "Agra · Delhi",
    duration: "3 Days / 2 Nights",
    price: "₹15,999",
    image: U("1587474260584-136574528ed5"),
    highlights: ["Taj Mahal Sunrise", "Agra Fort", "Qutub Minar", "Red Fort"],
    inclusions: ["Hotel Stay", "Breakfast", "Guide", "Cab Transfers"],
  },
  {
    slug: "udaipur-palace",
    name: "Udaipur Palace Tour",
    destination: "Udaipur, Rajasthan",
    duration: "4 Days / 3 Nights",
    price: "₹21,500",
    image: U("1568571780765-9276ac8b75a2"),
    highlights: ["City Palace", "Lake Pichola Boat Ride", "Saheliyon ki Bari"],
    inclusions: ["Lake-view Stay", "Meals", "Guide", "Transfers"],
  },
  {
    slug: "ajanta-ellora",
    name: "Ajanta Ellora Caves Tour",
    destination: "Aurangabad, Maharashtra",
    duration: "2 Days / 1 Night",
    price: "₹9,999",
    image: U("1599661046289-e31897846e41"),
    highlights: ["Ajanta Caves", "Ellora Kailasa Temple", "Daulatabad Fort"],
    inclusions: ["Stay", "Breakfast", "Heritage Guide", "Transport"],
  },
  {
    slug: "varanasi-cultural",
    name: "Varanasi Cultural Tour",
    destination: "Varanasi, UP",
    duration: "3 Days / 2 Nights",
    price: "₹12,500",
    image: U("1561361513-2d000a50f0dc"),
    highlights: ["Ganga Aarti", "Sarnath", "Boat Ride at Dawn"],
    inclusions: ["Stay", "Meals", "Guide", "Boat Rides"],
  },
  {
    slug: "mysore-palace",
    name: "Mysore Palace Tour",
    destination: "Mysore, Karnataka",
    duration: "2 Days / 1 Night",
    price: "₹8,999",
    image: U("1580891034037-c50e8d36c6e0"),
    highlights: ["Mysore Palace", "Chamundi Hills", "Brindavan Gardens"],
    inclusions: ["Stay", "Breakfast", "Guide", "Transport"],
  },
  {
    slug: "jodhpur-blue",
    name: "Jodhpur Blue City Tour",
    destination: "Jodhpur, Rajasthan",
    duration: "3 Days / 2 Nights",
    price: "₹16,999",
    image: U("1599661046289-e31897846e41"),
    highlights: ["Mehrangarh Fort", "Jaswant Thada", "Old Blue City Walk"],
    inclusions: ["Heritage Stay", "Meals", "Guide", "Transfers"],
  },
];

export const testimonials = [
  {
    name: "Ananya Sharma",
    role: "School Teacher · Pune",
    quote:
      "Our students lived the history they read in textbooks. The guides were brilliant and the logistics flawless.",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    name: "Rohit Mehta",
    role: "HR Manager · Infotech Ltd.",
    quote:
      "We took 60 employees on the Rajasthan heritage trip. Beautifully organised end to end — easily our best off-site.",
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    name: "Kavita Iyer",
    role: "Family Traveller · Bengaluru",
    quote:
      "Three generations of our family travelled together. Comfortable, safe, and full of stories we'll never forget.",
    avatar: "https://i.pravatar.cc/120?img=32",
  },
  {
    name: "Dr. Suresh Nair",
    role: "College Principal · Kochi",
    quote: "An educational tour worth every rupee. Our history students returned inspired.",
    avatar: "https://i.pravatar.cc/120?img=15",
  },
];

export const galleryImages = [
  { src: U("1564507592333-c60657eea523"), cat: "Palaces", alt: "Taj Mahal" },
  { src: U("1599661046289-e31897846e41"), cat: "Palaces", alt: "Hawa Mahal Jaipur" },
  { src: U("1568571780765-9276ac8b75a2"), cat: "Palaces", alt: "Udaipur Palace" },
  { src: U("1582510003544-4d00b7f74220"), cat: "Temples", alt: "Khajuraho temple" },
  { src: U("1561361513-2d000a50f0dc"), cat: "Temples", alt: "Varanasi ghats" },
  { src: U("1580891034037-c50e8d36c6e0"), cat: "Palaces", alt: "Mysore Palace" },
  { src: U("1587474260584-136574528ed5"), cat: "Forts", alt: "Red Fort Delhi" },
  { src: U("1524492412937-b28074a5d7da"), cat: "Heritage Streets", alt: "Heritage street" },
  { src: U("1514222134-b57cbb8ce073"), cat: "Group Memories", alt: "Group travel" },
  { src: U("1466442929976-97f336a657be"), cat: "Temples", alt: "Temple architecture" },
  { src: U("1548013146-72479768bada"), cat: "Forts", alt: "Mehrangarh fort" },
  { src: U("1477587458883-47145ed94245"), cat: "Caves", alt: "Cave temple" },
];

export const galleryCategories = [
  "All",
  "Forts",
  "Palaces",
  "Temples",
  "Caves",
  "Heritage Streets",
  "Group Memories",
] as const;

export const SITE = {
  name: "Derivative Bharat",
  tagline: "Heritage Group Tours of India",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@derivativebharat.in",
  address: "12, Heritage Lane, New Delhi 110001, India",
};
