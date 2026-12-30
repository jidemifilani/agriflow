export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  stock: number;
  image: string;
  description: string;
  origin: string;
  organic: boolean;
}

export interface ProcessingService {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: string;
  duration: string;
  capacity: string;
  icon: string;
  features: string[];
}

export const categories = [
  "All",
  "Grains & Cereals",
  "Fruits & Vegetables",
  "Livestock Products",
  "Spices & Herbs",
  "Root Crops",
  "Oils & Seeds",
] as const;

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Maize",
    category: "Grains & Cereals",
    price: 45000,
    unit: "per ton",
    stock: 250,
    image: "/images/p-maize.jpg",
    description:
      "High-quality yellow maize sourced from verified farms in the northern savannah. Ideal for animal feed, flour milling, and industrial processing.",
    origin: "Kaduna, Nigeria",
    organic: false,
  },
  {
    id: "2",
    name: "Organic Brown Rice",
    category: "Grains & Cereals",
    price: 92000,
    unit: "per ton",
    stock: 120,
    image: "/images/cat-rice.jpg",
    description:
      "Certified organic brown rice from irrigated paddies. Rich in fiber and essential minerals, perfect for health-conscious consumers.",
    origin: "Kebbi, Nigeria",
    organic: true,
  },
  {
    id: "3",
    name: "Fresh Tomatoes",
    category: "Fruits & Vegetables",
    price: 35000,
    unit: "per ton",
    stock: 80,
    image: "/images/cat-vegetables.jpg",
    description:
      "Vine-ripened tomatoes harvested at peak freshness. Suitable for processing into paste, puree, and canned products.",
    origin: "Jos, Nigeria",
    organic: false,
  },
  {
    id: "4",
    name: "Dried Chili Peppers",
    category: "Spices & Herbs",
    price: 180000,
    unit: "per ton",
    stock: 45,
    image: "/images/cat-spices.jpg",
    description:
      "Sun-dried chili peppers with rich color and intense heat. Used in spice blends, sauces, and industrial food processing.",
    origin: "Benue, Nigeria",
    organic: true,
  },
  {
    id: "5",
    name: "Cassava Flour",
    category: "Root Crops",
    price: 28000,
    unit: "per ton",
    stock: 300,
    image: "/images/p-cassava.jpg",
    description:
      "Finely milled cassava flour (fufu) from freshly harvested roots. Gluten-free alternative for baking and traditional meals.",
    origin: "Ogun, Nigeria",
    organic: false,
  },
  {
    id: "6",
    name: "Palm Oil (Crude)",
    category: "Oils & Seeds",
    price: 420000,
    unit: "per ton",
    stock: 60,
    image: "/images/cat-oils.jpg",
    description:
      "Crude red palm oil from sustainably managed plantations. Rich in carotenoids and vitamin E, used in cooking and cosmetics.",
    origin: "Edo, Nigeria",
    organic: false,
  },
  {
    id: "7",
    name: "Free-Range Eggs",
    category: "Livestock Products",
    price: 1800,
    unit: "per crate (30)",
    stock: 500,
    image: "/images/cat-livestock.jpg",
    description:
      "Free-range eggs from hens raised on natural feed. Higher in omega-3 and vitamins compared to conventional eggs.",
    origin: "Oyo, Nigeria",
    organic: true,
  },
  {
    id: "8",
    name: "Groundnut Seeds",
    category: "Oils & Seeds",
    price: 65000,
    unit: "per ton",
    stock: 180,
    image: "/images/p-groundnut.jpg",
    description:
      "Premium groundnut seeds for oil extraction or direct consumption. High protein content, ideal for the confectionery industry.",
    origin: "Kano, Nigeria",
    organic: false,
  },
  {
    id: "9",
    name: "Fresh Plantain",
    category: "Fruits & Vegetables",
    price: 18000,
    unit: "per ton",
    stock: 200,
    image: "/images/p-plantain.jpg",
    description:
      "Mature plantain bunches ready for processing into chips, flour, or direct retail. Consistent sizing and quality.",
    origin: "Ondo, Nigeria",
    organic: false,
  },
  {
    id: "10",
    name: "Turmeric Powder",
    category: "Spices & Herbs",
    price: 350000,
    unit: "per ton",
    stock: 25,
    image: "/images/p-turmeric.jpg",
    description:
      "Stone-ground turmeric powder with high curcumin content. Used in food coloring, spice blends, and pharmaceutical products.",
    origin: "Nasarawa, Nigeria",
    organic: true,
  },
  {
    id: "11",
    name: "Sorghum Grain",
    category: "Grains & Cereals",
    price: 38000,
    unit: "per ton",
    stock: 320,
    image: "/images/p-sorghum.jpg",
    description:
      "Red sorghum grain for brewing, flour production, and animal feed. Drought-resistant crop with consistent supply year-round.",
    origin: "Bauchi, Nigeria",
    organic: false,
  },
  {
    id: "12",
    name: "Honey (Raw)",
    category: "Livestock Products",
    price: 8500,
    unit: "per litre",
    stock: 150,
    image: "/images/p-honey.jpg",
    description:
      "Raw, unfiltered honey from forest apiaries. Rich in antioxidants and enzymes, suitable for food and skincare applications.",
    origin: "Taraba, Nigeria",
    organic: true,
  },
];

export const processingServices: ProcessingService[] = [
  {
    id: "milling",
    name: "Grain Milling & Grinding",
    description: "Industrial-scale milling for grains, cereals, and root crops.",
    longDescription:
      "Our state-of-the-art milling facility processes up to 500 tons per day with precision grinding technology. From wheat to maize, cassava to sorghum, we deliver consistent particle sizes for every application.",
    price: "From ₦15,000/ton",
    duration: "2-4 hours",
    capacity: "500 tons/day",
    icon: "factory",
    features: [
      "Precision particle-size control",
      "HACCP certified facility",
      "Quality testing at every stage",
      "Custom blending available",
    ],
  },
  {
    id: "cold-storage",
    name: "Cold Storage & Preservation",
    description: "Temperature-controlled warehousing for perishable produce.",
    longDescription:
      "Multi-zone cold storage facilities maintain optimal temperatures for every product category. From blast freezing at -40°C to controlled atmosphere storage for fruits, we keep your produce fresh from harvest to market.",
    price: "From ₦5,000/ton/week",
    duration: "Flexible contracts",
    capacity: "10,000 tons",
    icon: "snowflake",
    features: [
      "Multi-zone temperature control (-40°C to +15°C)",
      "Real-time IoT monitoring",
      "Automated inventory tracking",
      "24/7 generator backup",
    ],
  },
  {
    id: "packaging",
    name: "Sorting & Packaging",
    description: "Automated sorting, grading, and packaging for market-ready products.",
    longDescription:
      "AI-powered optical sorting separates produce by size, color, and quality. Our packaging lines handle everything from 50g retail sachets to 50kg industrial bags, with custom branding and labeling.",
    price: "From ₦8,000/ton",
    duration: "1-3 hours",
    capacity: "200 tons/day",
    icon: "package",
    features: [
      "AI-powered optical sorting",
      "Custom branding & labeling",
      "Retail to industrial sizes",
      "Vacuum and MAP options",
    ],
  },
  {
    id: "quality-testing",
    name: "Quality Testing & Certification",
    description: "Laboratory analysis for safety, nutrition, and export compliance.",
    longDescription:
      "Our ISO 17025-accredited laboratory provides comprehensive testing including mycotoxin screening, pesticide residue analysis, nutritional profiling, and export documentation for NAFDAC, EU, and USDA standards.",
    price: "From ₦25,000/sample",
    duration: "24-72 hours",
    capacity: "200 samples/day",
    icon: "flask",
    features: [
      "ISO 17025 accredited",
      "Mycotoxin & pesticide screening",
      "Nutritional analysis",
      "Export compliance certificates",
    ],
  },
  {
    id: "drying",
    name: "Solar & Mechanical Drying",
    description: "Moisture reduction for grains, spices, and herbs to extend shelf life.",
    longDescription:
      "Hybrid drying facilities combine solar thermal and mechanical dehydration for energy-efficient moisture reduction. We achieve target moisture levels (8-14%) with minimal nutrient loss and zero contamination risk.",
    price: "From ₦10,000/ton",
    duration: "6-24 hours",
    capacity: "100 tons/day",
    icon: "sun",
    features: [
      "Hybrid solar-mechanical systems",
      "Precise moisture control",
      "Minimal nutrient degradation",
      "Clean, contaminant-free environment",
    ],
  },
  {
    id: "oil-extraction",
    name: "Oil Extraction & Refining",
    description: "Cold-press and solvent extraction for edible and industrial oils.",
    longDescription:
      "From small-batch cold-press to large-scale solvent extraction, our facility handles groundnut, palm kernel, soybean, and specialty oils. Post-extraction refining includes degumming, bleaching, and deodorizing.",
    price: "From ₦30,000/ton",
    duration: "4-8 hours",
    capacity: "80 tons/day",
    icon: "droplets",
    features: [
      "Cold-press & solvent methods",
      "Full refining pipeline",
      "Byproduct recovery (cake, meal)",
      "Food-grade certification",
    ],
  },
];

export const dashboardStats = {
  totalProducts: 12,
  totalOrders: 1247,
  revenue: "₦48.2M",
  activeFarms: 86,
  monthlyOrders: [
    { month: "Jun", orders: 165, revenue: 5.2 },
    { month: "Jul", orders: 198, revenue: 6.1 },
    { month: "Aug", orders: 210, revenue: 6.8 },
    { month: "Sep", orders: 245, revenue: 7.9 },
    { month: "Oct", orders: 189, revenue: 6.3 },
    { month: "Nov", orders: 240, revenue: 8.1 },
  ],
  topProducts: [
    { name: "Premium Maize", sales: 342, percentage: 27 },
    { name: "Cassava Flour", sales: 289, percentage: 23 },
    { name: "Organic Brown Rice", sales: 198, percentage: 16 },
    { name: "Groundnut Seeds", sales: 167, percentage: 13 },
    { name: "Fresh Tomatoes", sales: 145, percentage: 12 },
  ],
  categoryDistribution: [
    { category: "Grains & Cereals", value: 38 },
    { category: "Fruits & Vegetables", value: 22 },
    { category: "Root Crops", value: 18 },
    { category: "Oils & Seeds", value: 12 },
    { category: "Spices & Herbs", value: 7 },
    { category: "Livestock Products", value: 3 },
  ],
};
