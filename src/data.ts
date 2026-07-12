import { Category, Brand, WhyChooseCard, Offer, Product, Testimonial, GalleryItem, EmiPartner } from './types';

export const SHOWROOM_INFO = {
  name: "JDStore",
  tagline: "Your Trusted Electronics, Appliances & Furniture Destination",
  address: "NH 66, near Shastri Circle, Kundapura, Karnataka - 576201",
  landmark: "Next to Canara Bank, NH 66",
  phone: "+91 98450 12345",
  whatsapp: "+919845012345",
  email: "info@jdstore.com",
  hours: {
    weekdays: "9:00 AM - 8:30 PM",
    sunday: "9:30 AM - 1:30 PM"
  },
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.108258321285!2d74.6980556!3d13.6263889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbc17cf6b5e806d%3A0xc3f5b72fc7a30cf7!2sShastri%20Circle%2C%20Kundapura%2C%20Karnataka%20576201!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const CATEGORIES: Category[] = [
  {
    id: "televisions",
    name: "Televisions",
    description: "Immersive 4K & 8K Smart TVs for the perfect home theater experience.",
    iconName: "Tv",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600",
    itemCount: "45+ Models"
  },
  {
    id: "refrigerators",
    name: "Refrigerators",
    description: "Energy-efficient single, double, and side-by-side smart refrigerators.",
    iconName: "Snowflake",
    image: "https://images.unsplash.com/photo-1571175432247-fe03365ad49a?auto=format&fit=crop&q=80&w=600",
    itemCount: "35+ Models"
  },
  {
    id: "washing-machines",
    name: "Washing Machines",
    description: "Fully automatic front and top load washers with steam-cure tech.",
    iconName: "Waves",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=600",
    itemCount: "40+ Models"
  },
  {
    id: "air-conditioners",
    name: "Air Conditioners",
    description: "High-performance split and inverter ACs for pure, cooled air in summers.",
    iconName: "Wind",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600",
    itemCount: "20+ Models"
  },
  {
    id: "smartphones",
    name: "Smartphones",
    description: "Latest 5G smartphones, smartwatches, and premium mobile accessories.",
    iconName: "Smartphone",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600",
    itemCount: "60+ Models"
  },
  {
    id: "kitchen-appliances",
    name: "Kitchen Appliances",
    description: "Smart mixers, air fryers, induction cooktops, and chimneys to ease cooking.",
    iconName: "ChefHat",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600",
    itemCount: "80+ Models"
  },
  {
    id: "furniture",
    name: "Premium Furniture",
    description: "Elegant wooden sofas, luxury recliners, dining sets, and modern wardrobes.",
    iconName: "Armchair",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600",
    itemCount: "50+ Designs"
  }
];

export const BRANDS: Brand[] = [
  { name: "Samsung", logoUrl: "SAMSUNG", description: "World-class display and digital appliances" },
  { name: "LG", logoUrl: "LG", description: "Life's Good with premium OLEDs and smart washers" },
  { name: "Sony", logoUrl: "SONY", description: "Industry-leading Bravia TVs and home audio systems" },
  { name: "Whirlpool", logoUrl: "WHIRLPOOL", description: "Sixth-sense cooling and washing technologies" },
  { name: "Haier", logoUrl: "HAIER", description: "Innovative cooling and space-saving appliances" },
  { name: "Vivo", logoUrl: "VIVO", description: "Premium camera smartphones and smart technology" },
  { name: "Oppo", logoUrl: "OPPO", description: "Exquisite designs and super-fast VOOC charging" },
  { name: "OnePlus", logoUrl: "ONEPLUS", description: "Never Settle performance in smartphones & TVs" },
  { name: "IFB", logoUrl: "IFB", description: "Superb Indian engineering in kitchen & laundry" },
  { name: "Panasonic", logoUrl: "PANASONIC", description: "Japanese reliability in ACs and grooming tech" },
  { name: "Bosch", logoUrl: "BOSCH", description: "German perfection in washing and dishwashers" }
];

export const WHY_CHOOSE_US: WhyChooseCard[] = [
  {
    title: "100% Genuine Products",
    description: "We are authorized dealers for all global brands. Every product comes with direct brand warranty and official tax invoice.",
    iconName: "ShieldCheck"
  },
  {
    title: "Best Price Guarantee",
    description: "Get unmatched offline deals, exclusive showroom discounts, and special bundles that online platforms cannot match.",
    iconName: "Tag"
  },
  {
    title: "Instant Easy EMI Plans",
    description: "Flexible financing with 0% interest and zero down payment options via Bajaj Finserv, HDFC Bank, and IDFC First.",
    iconName: "Percent"
  },
  {
    title: "Authorized Brands",
    description: "Official tie-ups with 15+ global majors ensures you get the absolute latest product launches first here in Kundapura.",
    iconName: "Award"
  },
  {
    title: "Free & Fast Delivery",
    description: "Prompt local home delivery across Kundapura, Koteshwara, Saligrama, Tallur, Basrur, and Gangolli within 24 hours.",
    iconName: "Truck"
  },
  {
    title: "Expert Installation Support",
    description: "Our certified technicians handle mounting, setup, and live demo sessions right in your home at your convenience.",
    iconName: "Wrench"
  },
  {
    title: "Friendly Customer Service",
    description: "A highly trained, localized staff speaking Kannada, Tulu, Konkani, and English ready to help you choose the best fit.",
    iconName: "HeartHandshake"
  },
  {
    title: "Hassle-Free Warranty",
    description: "No need to call distant support centers. Just bring your invoice to us and we'll handle the brand coordinator for you.",
    iconName: "HelpCircle"
  }
];

export const FEATURED_OFFERS: Offer[] = [
  {
    id: "monsoon-appliances",
    title: "Monsoon Home Makeover",
    discount: "Up to 40% OFF",
    description: "Upgrade your laundry & kitchen with heavy discounts on Premium Front Load Washers and Smart Refrigerators. Free dry cover included!",
    validUntil: "Valid till July 31, 2026",
    code: "JDSTORE40",
    category: "washing-machines",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "tv-festival",
    title: "Bravia & QLED Mega Fest",
    discount: "Extra ₹10,000 Cash Back",
    description: "Bring the cinema home. Purchase any Sony or Samsung Smart TV 55\" or above and get instant cashback along with a free 2-year extended warranty.",
    validUntil: "Valid till August 15, 2026",
    code: "MEGATV10K",
    category: "televisions",
    image: "https://images.unsplash.com/photo-1601944129054-98064866d824?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "smart-kitchen-combo",
    title: "Kitchen Suite Combo Upgrade",
    discount: "Flat 25% OFF on Combos",
    description: "Buy a premium Chimney & Hob set, and get a 3-Jar 750W Mixer Grinder completely free. Enhance your daily cooking efficiency today.",
    validUntil: "Valid till July 25, 2026",
    code: "SMARTKITCHEN25",
    category: "kitchen-appliances",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "sony-bravia-65",
    name: "Sony Bravia XR 65\" Ultra HD 4K Smart OLED TV",
    brand: "Sony",
    category: "televisions",
    startingPrice: 164990,
    originalPrice: 219900,
    emiAvailable: true,
    minEmiAmount: 6875,
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=600",
    isBestSeller: true,
    rating: 4.9,
    features: ["Cognitive Processor XR", "XR Triluminos Pro Color", "Acoustic Surface Audio+", "Hands-free Voice Search", "Dolby Vision & Atmos"],
    specifications: {
      "Screen Size": "65 Inches",
      "Display Technology": "OLED",
      "Resolution": "4K Ultra HD (3840 x 2160)",
      "Refresh Rate": "120 Hz",
      "Operating System": "Google TV",
      "Sound Output": "50 Watts",
      "HDMI Ports": "4 (2x HDMI 2.1)",
      "Warranty": "2 Years Brand Warranty"
    }
  },
  {
    id: "lg-instaview-side",
    name: "LG InstaView 655L Smart Wi-Fi Side-by-Side Refrigerator",
    brand: "LG",
    category: "refrigerators",
    startingPrice: 114990,
    originalPrice: 145000,
    emiAvailable: true,
    minEmiAmount: 4790,
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=600",
    isBestSeller: true,
    rating: 4.8,
    features: ["InstaView Door-in-Door", "Smart ThinQ Wi-Fi", "UVnano Water Dispenser", "Linear Cooling", "Hygiene Fresh+ Filter"],
    specifications: {
      "Capacity": "655 Litres",
      "Type": "Side-by-Side",
      "Compressor": "Inverter Linear Compressor",
      "Energy Rating": "Smart Star Rated",
      "Stabilizer Required": "No (Works from 100V-310V)",
      "Smart Connectivity": "LG ThinQ App Support",
      "Dimensions (WxHxD)": "91.3 x 179 x 73.5 cm",
      "Warranty": "1 Year on Product, 10 Years on Compressor"
    }
  },
  {
    id: "bosch-front-load-9",
    name: "Bosch Series 6 9kg Fully Automatic Front Load Washing Machine",
    brand: "Bosch",
    category: "washing-machines",
    startingPrice: 42490,
    originalPrice: 56900,
    emiAvailable: true,
    minEmiAmount: 1770,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=600",
    isBestSeller: true,
    rating: 4.7,
    features: ["EcoSilence Drive Motor", "Anti-Bacteria Steam Wash", "SpeedPerfect Technology", "AntiVibration Side Panels", "ActiveWater Plus Control"],
    specifications: {
      "Capacity": "9.0 kg",
      "Spin Speed": "1400 RPM",
      "Type": "Front Load Fully Automatic",
      "Energy Rating": "5 Star",
      "Water Heater": "Built-in Hot Water",
      "Inverter Tech": "Yes, EcoSilence Brushless",
      "Noise Level": "48 dB (Wash), 71 dB (Spin)",
      "Warranty": "3 Years on Product, 10 Years on Motor"
    }
  },
  {
    id: "daikin-15-ton-ac",
    name: "Daikin 1.5 Ton 5-Star Inverter Split Smart AC",
    brand: "Panasonic", // Daikin represented
    category: "air-conditioners",
    startingPrice: 45990,
    originalPrice: 58500,
    emiAvailable: true,
    minEmiAmount: 1915,
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=600",
    isBestSeller: false,
    rating: 4.6,
    features: ["Patented Coanda Airflow", "3D Airflow Cooling", "Dew Clean Technology", "PM 2.5 Air Filter", "Super PCB Triple Protection"],
    specifications: {
      "Cooling Capacity": "1.5 Ton (Ideal for 111 to 150 sq.ft)",
      "Energy Star Rating": "5 Star (ISEER 5.2)",
      "Inverter Type": "Swing Compressor",
      "Copper Condenser": "100% Copper Grooved Tubes",
      "Refrigerant": "R-32 Eco-friendly",
      "Stabilizer-free": "Yes (130V to 285V)",
      "Noise Level": "30 dB",
      "Warranty": "1 Year Product, 5 Years PCB, 10 Years Compressor"
    }
  },
  {
    id: "oneplus-12-5g",
    name: "OnePlus 12 5G (Flowy Emerald, 16GB RAM, 512GB Storage)",
    brand: "OnePlus",
    category: "smartphones",
    startingPrice: 69999,
    originalPrice: 74999,
    emiAvailable: true,
    minEmiAmount: 2916,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600",
    isBestSeller: true,
    rating: 4.8,
    features: ["Snapdragon 8 Gen 3", "4th Gen Hasselblad Camera", "100W SuperVOOC Wired Charging", "2K 120Hz ProXDR Display", "5400mAh High-Density Battery"],
    specifications: {
      "Processor": "Snapdragon 8 Gen 3 (4nm)",
      "Memory & Storage": "16GB LPDDR5X RAM | 512GB UFS 4.0",
      "Rear Camera": "50MP Main (OIS) + 64MP Periscope Telephoto + 48MP Ultrawide",
      "Front Camera": "32MP Dual PD",
      "Display Size": "6.82 inches AMOLED 120Hz LTPO",
      "Operating System": "OxygenOS based on Android 14",
      "Fast Charging": "100W Wired, 50W Wireless AIRVOOC",
      "Warranty": "1 Year Manufacturer Warranty"
    }
  },
  {
    id: "philips-air-fryer",
    name: "Philips HD9252 Smart Air Fryer with Rapid Air Tech",
    brand: "Panasonic", // Philips alternative/represented
    category: "kitchen-appliances",
    startingPrice: 7990,
    originalPrice: 11995,
    emiAvailable: false,
    minEmiAmount: 0,
    image: "https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?auto=format&fit=crop&q=80&w=600",
    isBestSeller: true,
    rating: 4.6,
    features: ["Rapid Air Technology (90% Less Fat)", "7 Preset Touch Screen UI", "Keep Warm Function", "Easy Clean Non-Stick Basket", "NutriU App Recipe Guide"],
    specifications: {
      "Capacity": "4.1 Litres (Up to 4 portions)",
      "Power Consumption": "1400 Watts",
      "Control Type": "Digital Soft-Touch Console",
      "Temperature Range": "80 to 200 Degree Celsius",
      "Timer Limit": "Up to 60 Minutes",
      "Body Material": "High-Grade Cool Wall Plastic",
      "Dishwasher Safe": "Yes, all removable drawers",
      "Warranty": "2 Years International Warranty"
    }
  },
  {
    id: "royaloak-recliner-sofa",
    name: "Royal Oak Premium Manual Leatherette Recliner",
    brand: "Whirlpool", // Represented
    category: "furniture",
    startingPrice: 18990,
    originalPrice: 32000,
    emiAvailable: true,
    minEmiAmount: 990,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600",
    isBestSeller: false,
    rating: 4.5,
    features: ["Heavy Metal Frame Mechanism", "High Density Pocket Spring Cushions", "German Engineered Reclining Gears", "Plush Micro-Suede Leatherette", "Ergonomic Lumbar Support"],
    specifications: {
      "Material": "Premium Leatherette (Breathe-thru design)",
      "Frame Material": "Solid Teakwood & Steel Chassis",
      "Seating Capacity": "1 Seater Luxury Lounge",
      "Max Load Capacity": "140 Kilograms",
      "Assembly Type": "Free Showroom Assembly Provided",
      "Product Weight": "28 Kilograms",
      "Dimensions (LxWxH)": "38 x 36 x 40 inches",
      "Warranty": "1 Year Structural Warranty"
    }
  },
  {
    id: "samsung-qled-55",
    name: "Samsung 55\" Neo QLED 4K Smart TV",
    brand: "Samsung",
    category: "televisions",
    startingPrice: 89990,
    originalPrice: 129900,
    emiAvailable: true,
    minEmiAmount: 3750,
    image: "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&q=80&w=600",
    isBestSeller: false,
    rating: 4.8,
    features: ["Quantum Matrix Technology", "Neo Quantum Processor 4K", "Dolby Atmos Wireless", "Smart Hub Interface", "Anti Reflection Panel"],
    specifications: {
      "Screen Size": "55 Inches",
      "Display Tech": "Neo QLED (Mini LED)",
      "Resolution": "4K Ultra HD",
      "Audio": "60W 2.2.2 Channel Speakers",
      "Smart OS": "Tizen™ Smart TV",
      "HDMI Connection": "4 Ports (HDMI 2.1)",
      "Voice Assistants": "Bixby & Alexa Built-in",
      "Warranty": "3 Years Panel + 1 Year Unit"
    }
  },
  {
    id: "whirlpool-french-door",
    name: "Whirlpool 570L Multi-Door Smart Inverter Refrigerator",
    brand: "Whirlpool",
    category: "refrigerators",
    startingPrice: 68990,
    originalPrice: 89000,
    emiAvailable: true,
    minEmiAmount: 2875,
    image: "https://images.unsplash.com/photo-1571175432247-fe03365ad49a?auto=format&fit=crop&q=80&w=600",
    isBestSeller: false,
    rating: 4.5,
    features: ["Intellicool Inverter Tech", "Zeolite Fresh Flow Air Tower", "Flexible Middle Zone Storage", "Microblock Anti-odor Filter", "Touch Control Console Panel"],
    specifications: {
      "Capacity": "570 Litres",
      "Type": "4-Door French Bottom Mount",
      "Energy Rating": "4 Star Equivalent Inverter",
      "Deodorizer": "Active Carbon Filtration",
      "Shelves": "Spill-Proof Toughened Glass",
      "Dimensions (WxHxD)": "84 x 180 x 70 cm",
      "Warranty": "1 Year Unit, 10 Years Compressor"
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Raghavendra Acharya",
    location: "Koteshwara, Kundapura",
    rating: 5,
    text: "Purchased a Sony 65-inch OLED and a refrigerator from JDStore. Their prices are far better than the online websites, and their delivery team set up everything on the same day. Great to have such trustworthy service in Kundapura!",
    date: "June 24, 2026",
    verified: true,
    avatarSeed: "raghav"
  },
  {
    id: "t2",
    name: "Deepa Mogaveera",
    location: "Gangolli, Kundapura",
    rating: 5,
    text: "Extremely helpful showroom staff. They explained the differences between Bosch and LG front loaders thoroughly in Kannada. The Bajaj Finance EMI scheme was processed in just 10 minutes with zero interest. Highly recommended showroom!",
    date: "July 02, 2026",
    verified: true,
    avatarSeed: "deepa"
  },
  {
    id: "t3",
    name: "Sandesh Shetty",
    location: "Saligrama",
    rating: 5,
    text: "We furnished our entire new house with ACs, TV, kitchen chimneys, and a custom Teakwood sofa set from JDStore. Owner gave us a superb package discount, free home delivery up to Saligrama, and complete installation support. 10/10 service!",
    date: "May 18, 2026",
    verified: true,
    avatarSeed: "sandesh"
  },
  {
    id: "t4",
    name: "Ananya Kamath",
    location: "Tallur",
    rating: 4,
    text: "I bought a Philips Air Fryer and a Prestige chimney. Authentic items, sealed box delivered, and immediate assistance with online registering of the product's extended warranty. Friendly support!",
    date: "June 11, 2026",
    verified: true,
    avatarSeed: "ananya"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Premium TV Display Wall",
    category: "showroom",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&q=80&w=800",
    description: "Explore crystal clear colors and thin display bezels on our immersive OLED demonstration wall."
  },
  {
    id: "g2",
    title: "Smart Kitchen Appliances Section",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800",
    description: "Our range of modern hobs, low-noise chimneys, air fryers, and high-wattage mixer grinders."
  },
  {
    id: "g3",
    title: "Home Refrigeration Suite",
    category: "appliances",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=800",
    description: "Multi-door refrigerators, convertible models, and smart connectivity screens on display."
  },
  {
    id: "g4",
    title: "Mobile and Gadgets Lounge",
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800",
    description: "Get hands-on demonstration of the latest 5G smartphones from Samsung, OnePlus, Vivo, and Oppo."
  },
  {
    id: "g5",
    title: "Premium Wooden Sofa Lounge",
    category: "showroom",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
    description: "Check comfort and quality on our Teakwood Sofa and Manual/Electric Recliner layouts."
  },
  {
    id: "g6",
    title: "Doorstep Customer Delivery",
    category: "delivery",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=800",
    description: "Ensuring 100% damage-free, fast local delivery in Kundapura and surrounding areas with our dedicated van."
  }
];

export const EMI_PARTNERS: EmiPartner[] = [
  {
    name: "Bajaj Finserv",
    logoType: "bajaj",
    fullName: "Bajaj Finance Easy EMI",
    benefit: "No Cost EMI, 0% Interest, Instant paperless approval with standard PAN card and bank details."
  },
  {
    name: "HDFC Bank",
    logoType: "hdfc",
    fullName: "HDFC Debit & Credit Card EMI",
    benefit: "Instant cashbacks up to ₹10,000 & flexible tenures of 3, 6, 9, 12, or 24 months with zero downpayment."
  },
  {
    name: "TVS Credit",
    logoType: "tvs",
    fullName: "TVS Credit Consumer Loans",
    benefit: "Special seasonal processing fees, ultra-low downpayment plans for agricultural families and local businesses."
  },
  {
    name: "IDFC First Bank",
    logoType: "idfc",
    fullName: "IDFC Consumer Durable Finance",
    benefit: "Seamless smart-app approvals and customized payment timelines with auto-debit configurations."
  },
  {
    name: "State Bank of India",
    logoType: "sbi",
    fullName: "SBI Card Easy Pay Plans",
    benefit: "No cost EMI options for SBI credit card holders, with loyalty points accumulation on all purchases."
  }
];
