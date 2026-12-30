export interface Farm {
  id: string;
  name: string;
  owner: string;
  location: string;
  state: string;
  size: string;
  crops: string[];
  rating: number;
  verified: boolean;
  organic: boolean;
  established: number;
  description: string;
  certifications: string[];
  image: string;
}

export interface Order {
  id: string;
  date: string;
  customer: string;
  products: { name: string; quantity: number; unit: string; price: number }[];
  total: number;
  status: "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "unpaid" | "partial" | "paid";
  farm: string;
  deliveryDate: string;
  trackingId: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

export interface InventoryItem {
  id: string;
  product: string;
  category: string;
  warehouse: string;
  quantity: number;
  unit: string;
  minStock: number;
  lastRestocked: string;
  expiryDate: string;
  status: "in-stock" | "low-stock" | "out-of-stock" | "expiring-soon";
}

export interface WeatherData {
  location: string;
  temp: number;
  humidity: number;
  condition: string;
  rainfall: number;
  forecast: { day: string; high: number; low: number; condition: string }[];
  alerts: string[];
  soilMoisture: number;
  uvIndex: number;
}

export interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "order" | "stock" | "quality" | "system" | "farm";
  read: boolean;
  time: string;
}

export const farms: Farm[] = [
  {
    id: "f1",
    name: "Greenfield Cooperative",
    owner: "Alhaji Musa Danladi",
    location: "Zaria",
    state: "Kaduna",
    size: "2,500 hectares",
    crops: ["Maize", "Sorghum", "Millet"],
    rating: 4.9,
    verified: true,
    organic: false,
    established: 2008,
    description: "One of the largest cooperative farms in the northern savannah belt, specializing in grain production with modern irrigation systems.",
    certifications: ["NAFDAC Verified", "GlobalG.A.P."],
    image: "/images/hero-fields.jpg",
  },
  {
    id: "f2",
    name: "Sunrise Organic Farm",
    owner: "Mrs. Ngozi Eze",
    location: "Enugu",
    state: "Enugu",
    size: "180 hectares",
    crops: ["Rice", "Vegetables", "Herbs"],
    rating: 4.8,
    verified: true,
    organic: true,
    established: 2015,
    description: "Certified organic farm producing premium rice and vegetables using sustainable farming methods and natural pest control.",
    certifications: ["Organic Certified", "NAFDAC Verified"],
    image: "/images/cat-vegetables.jpg",
  },
  {
    id: "f3",
    name: "Plateau Highland Farms",
    owner: "Danjuma Bitrus",
    location: "Jos",
    state: "Plateau",
    size: "800 hectares",
    crops: ["Tomatoes", "Peppers", "Potatoes", "Strawberries"],
    rating: 4.7,
    verified: true,
    organic: false,
    established: 2012,
    description: "High-altitude farm taking advantage of Jos's cool climate for year-round vegetable production and cold-climate fruit cultivation.",
    certifications: ["NAFDAC Verified", "ISO 22000"],
    image: "/images/hero-greenhouse.jpg",
  },
  {
    id: "f4",
    name: "Benue Valley Agro",
    owner: "Chief Terkimbi Adoga",
    location: "Makurdi",
    state: "Benue",
    size: "3,200 hectares",
    crops: ["Yam", "Cassava", "Soybeans", "Sesame"],
    rating: 4.6,
    verified: true,
    organic: false,
    established: 2005,
    description: "Major root crop and oilseed producer in the food basket of the nation, with integrated processing for cassava flour and soy oil.",
    certifications: ["NAFDAC Verified", "SON Certified"],
    image: "/images/cat-roots.jpg",
  },
  {
    id: "f5",
    name: "Kano Groundnut Estate",
    owner: "Alhaji Kabiru Sani",
    location: "Kano",
    state: "Kano",
    size: "1,500 hectares",
    crops: ["Groundnuts", "Cowpeas", "Cotton"],
    rating: 4.5,
    verified: true,
    organic: false,
    established: 2010,
    description: "Reviving the groundnut pyramid legacy with mechanized farming, modern storage, and direct export relationships.",
    certifications: ["NAFDAC Verified", "Export Quality"],
    image: "/images/cat-grains.jpg",
  },
  {
    id: "f6",
    name: "Kebbi Rice Farms Ltd",
    owner: "Dr. Aisha Bello",
    location: "Birnin Kebbi",
    state: "Kebbi",
    size: "4,000 hectares",
    crops: ["Rice", "Wheat", "Sugar Cane"],
    rating: 4.9,
    verified: true,
    organic: true,
    established: 2016,
    description: "Award-winning rice farm leading the nation's rice self-sufficiency drive with improved seed varieties and gravity-fed irrigation.",
    certifications: ["Organic Certified", "NAFDAC Verified", "Presidential Award"],
    image: "/images/hero-harvest.jpg",
  },
  {
    id: "f7",
    name: "Taraba Honey Co-op",
    owner: "Pa Samuel Yohanna",
    location: "Jalingo",
    state: "Taraba",
    size: "500 apiaries",
    crops: ["Honey", "Beeswax", "Propolis"],
    rating: 4.8,
    verified: true,
    organic: true,
    established: 2011,
    description: "Forest-based beekeeping cooperative producing raw, unfiltered honey from diverse tropical flora in the Taraba river basin.",
    certifications: ["Organic Certified", "Fair Trade"],
    image: "/images/cat-livestock.jpg",
  },
  {
    id: "f8",
    name: "Edo Palm Estates",
    owner: "Osaro Osagie",
    location: "Benin City",
    state: "Edo",
    size: "6,000 hectares",
    crops: ["Oil Palm", "Rubber", "Cocoa"],
    rating: 4.4,
    verified: true,
    organic: false,
    established: 2003,
    description: "Sustainable oil palm plantation with integrated mill producing crude and refined palm oil, kernel oil, and palm kernel cake.",
    certifications: ["RSPO Certified", "NAFDAC Verified"],
    image: "/images/cat-oils.jpg",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-2026-001",
    date: "2026-11-18",
    customer: "Kano Milling Corporation",
    products: [
      { name: "Premium Maize", quantity: 250, unit: "tons", price: 45000 },
      { name: "Sorghum Grain", quantity: 100, unit: "tons", price: 38000 },
    ],
    total: 15050000,
    status: "processing",
    paymentStatus: "partial",
    farm: "Greenfield Cooperative",
    deliveryDate: "2026-11-25",
    trackingId: "TRK-AGF-78291",
  },
  {
    id: "ORD-2026-002",
    date: "2026-11-17",
    customer: "FreshMart Supermarkets",
    products: [
      { name: "Fresh Tomatoes", quantity: 50, unit: "tons", price: 35000 },
      { name: "Fresh Plantain", quantity: 30, unit: "tons", price: 18000 },
    ],
    total: 2290000,
    status: "shipped",
    paymentStatus: "paid",
    farm: "Plateau Highland Farms",
    deliveryDate: "2026-11-20",
    trackingId: "TRK-AGF-78290",
  },
  {
    id: "ORD-2026-003",
    date: "2026-11-16",
    customer: "Golden Foods International",
    products: [
      { name: "Organic Brown Rice", quantity: 80, unit: "tons", price: 92000 },
    ],
    total: 7360000,
    status: "confirmed",
    paymentStatus: "paid",
    farm: "Kebbi Rice Farms Ltd",
    deliveryDate: "2026-11-28",
    trackingId: "TRK-AGF-78289",
  },
  {
    id: "ORD-2026-004",
    date: "2026-11-15",
    customer: "SpiceWorld Nigeria",
    products: [
      { name: "Dried Chili Peppers", quantity: 20, unit: "tons", price: 180000 },
      { name: "Turmeric Powder", quantity: 10, unit: "tons", price: 350000 },
    ],
    total: 7100000,
    status: "delivered",
    paymentStatus: "paid",
    farm: "Plateau Highland Farms",
    deliveryDate: "2026-11-18",
    trackingId: "TRK-AGF-78288",
  },
  {
    id: "ORD-2026-005",
    date: "2026-11-14",
    customer: "Lagos Bakeries Union",
    products: [
      { name: "Cassava Flour", quantity: 150, unit: "tons", price: 28000 },
    ],
    total: 4200000,
    status: "delivered",
    paymentStatus: "paid",
    farm: "Benue Valley Agro",
    deliveryDate: "2026-11-17",
    trackingId: "TRK-AGF-78287",
  },
  {
    id: "ORD-2026-006",
    date: "2026-11-13",
    customer: "PureOil Industries",
    products: [
      { name: "Groundnut Seeds", quantity: 100, unit: "tons", price: 65000 },
      { name: "Palm Oil (Crude)", quantity: 40, unit: "tons", price: 420000 },
    ],
    total: 23300000,
    status: "pending",
    paymentStatus: "unpaid",
    farm: "Kano Groundnut Estate",
    deliveryDate: "2026-11-30",
    trackingId: "TRK-AGF-78286",
  },
];

export const inventoryItems: InventoryItem[] = [
  { id: "inv-1", product: "Premium Maize", category: "Grains & Cereals", warehouse: "Kaduna Central", quantity: 250, unit: "tons", minStock: 50, lastRestocked: "2026-11-15", expiryDate: "2027-05-15", status: "in-stock" },
  { id: "inv-2", product: "Organic Brown Rice", category: "Grains & Cereals", warehouse: "Kebbi Storage", quantity: 120, unit: "tons", minStock: 30, lastRestocked: "2026-11-10", expiryDate: "2027-04-10", status: "in-stock" },
  { id: "inv-3", product: "Fresh Tomatoes", category: "Fruits & Vegetables", warehouse: "Jos Cold Storage", quantity: 80, unit: "tons", minStock: 100, lastRestocked: "2026-11-18", expiryDate: "2026-11-28", status: "low-stock" },
  { id: "inv-4", product: "Dried Chili Peppers", category: "Spices & Herbs", warehouse: "Makurdi Dry Store", quantity: 45, unit: "tons", minStock: 20, lastRestocked: "2026-10-30", expiryDate: "2027-10-30", status: "in-stock" },
  { id: "inv-5", product: "Cassava Flour", category: "Root Crops", warehouse: "Ogun Processing Hub", quantity: 300, unit: "tons", minStock: 100, lastRestocked: "2026-11-12", expiryDate: "2027-02-12", status: "in-stock" },
  { id: "inv-6", product: "Palm Oil (Crude)", category: "Oils & Seeds", warehouse: "Benin Oil Terminal", quantity: 60, unit: "tons", minStock: 50, lastRestocked: "2026-11-05", expiryDate: "2027-11-05", status: "in-stock" },
  { id: "inv-7", product: "Free-Range Eggs", category: "Livestock Products", warehouse: "Ibadan Cold Chain", quantity: 500, unit: "crates", minStock: 200, lastRestocked: "2026-11-19", expiryDate: "2026-12-03", status: "in-stock" },
  { id: "inv-8", product: "Groundnut Seeds", category: "Oils & Seeds", warehouse: "Kano Silo Complex", quantity: 180, unit: "tons", minStock: 50, lastRestocked: "2026-11-08", expiryDate: "2027-05-08", status: "in-stock" },
  { id: "inv-9", product: "Turmeric Powder", category: "Spices & Herbs", warehouse: "Nasarawa Dry Store", quantity: 25, unit: "tons", minStock: 30, lastRestocked: "2026-10-20", expiryDate: "2027-10-20", status: "low-stock" },
  { id: "inv-10", product: "Fresh Plantain", category: "Fruits & Vegetables", warehouse: "Ondo Ripening Hub", quantity: 0, unit: "tons", minStock: 50, lastRestocked: "2026-11-01", expiryDate: "2026-11-15", status: "out-of-stock" },
  { id: "inv-11", product: "Sorghum Grain", category: "Grains & Cereals", warehouse: "Bauchi Silo", quantity: 320, unit: "tons", minStock: 100, lastRestocked: "2026-11-14", expiryDate: "2027-05-14", status: "in-stock" },
  { id: "inv-12", product: "Honey (Raw)", category: "Livestock Products", warehouse: "Jalingo Packing House", quantity: 150, unit: "litres", minStock: 50, lastRestocked: "2026-11-11", expiryDate: "2028-11-11", status: "in-stock" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "reducing-post-harvest-losses",
    title: "How Technology Is Reducing Post-Harvest Losses by 60%",
    excerpt: "New IoT sensors and cold chain innovations are transforming how Nigerian farmers store and transport produce.",
    content: `Post-harvest losses in Nigeria have traditionally claimed up to 40% of agricultural output. For a nation that depends on agriculture for 25% of its GDP, this represents billions of naira in lost value annually.\n\nAt AgriFlow, we've deployed IoT-enabled temperature sensors across our cold chain network. These sensors provide real-time monitoring of produce conditions from farm gate to processor, alerting our logistics team the moment temperatures deviate from optimal ranges.\n\nThe results have been remarkable: partner farms using our integrated storage and transport system have seen post-harvest losses drop from 35-40% to just 12-15% — a 60% improvement.\n\nKey technologies driving this change:\n\n1. **Solar-powered cold rooms** at collection points, reducing the gap between harvest and cold storage\n2. **GPS-tracked refrigerated trucks** with remote temperature monitoring\n3. **Automated sorting systems** that identify and separate damaged produce before it affects healthy stock\n4. **Predictive analytics** that match harvest volumes with available processing capacity\n\nThe future is even more promising. We're piloting drone-based monitoring that can assess crop maturity from the air, allowing us to schedule harvesting at the precise moment of peak quality.`,
    author: "Dr. Ibrahim Musa",
    date: "2026-11-15",
    category: "Technology",
    readTime: "5 min read",
    image: "/images/hero-greenhouse.jpg",
  },
  {
    slug: "organic-farming-nigeria",
    title: "The Rise of Organic Farming in Nigeria: Opportunities and Challenges",
    excerpt: "Nigeria's organic agriculture sector is growing at 20% annually as global demand for clean produce surges.",
    content: `The global organic food market reached $280 billion in 2025, and Nigeria is positioning itself to capture a larger share. With rich soil diversity across its ecological zones and a growing consumer class demanding cleaner food, the conditions are ripe.\n\nAgriFlow currently works with 85 certified organic farms, and that number is growing by 20% each quarter. These farms command premium prices — often 40-80% above conventional equivalents — but face unique challenges.\n\nThe main hurdles include:\n- Certification costs ($3,000-5,000 for international organic certifications)\n- Limited access to organic-approved inputs\n- Knowledge gaps in biological pest management\n- Market access and price discovery\n\nAgriFlow addresses these through our organic onboarding program, which provides subsidized certification, training, and guaranteed purchase agreements at premium prices.`,
    author: "Mrs. Ngozi Eze",
    date: "2026-11-10",
    category: "Farming",
    readTime: "7 min read",
    image: "/images/cat-vegetables.jpg",
  },
  {
    slug: "cassava-value-chain",
    title: "Nigeria's Cassava Value Chain: From Subsistence to Industrial Scale",
    excerpt: "With 60 million tons produced annually, Nigeria is exploring cassava's potential beyond garri and fufu.",
    content: `Nigeria is the world's largest cassava producer, yet most output is consumed locally in traditional forms. The cassava industrial revolution is changing this — ethanol, industrial starch, high-quality flour, and biodegradable packaging are creating new value chains.\n\nAgriFlow's cassava processing partners now convert raw roots into 12 different products, from HQCF (High Quality Cassava Flour) for the bakery industry to modified starch for the pharmaceutical sector.\n\nThe economics are compelling: a ton of raw cassava sells for ₦18,000-25,000, but processed cassava flour commands ₦28,000-35,000, and industrial starch reaches ₦120,000+ per ton.\n\nKey developments:\n- **Government policies** mandating 20% cassava flour inclusion in bread\n- **New high-yielding varieties** with 40+ tons/hectare potential\n- **Mechanized peeling and processing** reducing labor costs by 70%\n- **Export markets** in Asia and Europe for cassava chips and starch`,
    author: "Adaeze Okonkwo",
    date: "2026-11-05",
    category: "Industry",
    readTime: "6 min read",
    image: "/images/cat-roots.jpg",
  },
  {
    slug: "climate-smart-agriculture",
    title: "Climate-Smart Agriculture: Adapting Nigerian Farms to Changing Weather",
    excerpt: "Erratic rainfall patterns demand new approaches — precision irrigation and drought-tolerant varieties lead the way.",
    content: `Nigeria's agricultural zones are shifting. The savannah belt receives 15% less rainfall than a decade ago, while the southern forest zone faces increased flooding. For farmers who depend on predictable seasons, this is an existential challenge.\n\nClimate-smart agriculture (CSA) offers a framework for adaptation. At AgriFlow, we're supporting partner farms with:\n\n1. **Precision irrigation** — drip and sprinkler systems that use 60% less water than flood irrigation\n2. **Drought-tolerant seed varieties** developed by IITA and national research institutes\n3. **Weather-indexed insurance** that pays out automatically when rainfall deviates from historical norms\n4. **Agroforestry systems** that combine crops with trees for microclimate regulation\n5. **Soil health monitoring** using satellite imagery and ground sensors\n\nEarly results show 25% yield improvements on farms that have adopted the full CSA package, with 40% reduction in crop failure events.`,
    author: "Dr. Chidi Nnamdi",
    date: "2026-10-28",
    category: "Sustainability",
    readTime: "8 min read",
    image: "/images/hero-fields.jpg",
  },
  {
    slug: "export-readiness-guide",
    title: "Preparing Nigerian Farm Products for Export: A Complete Guide",
    excerpt: "NAFDAC, EU, USDA — navigating the maze of export certifications with a practical checklist.",
    content: `Exporting agricultural products from Nigeria is a multi-step process, but the rewards are significant. Export-grade groundnuts, sesame, shea butter, and cocoa command 2-3x domestic prices.\n\nThis guide walks through the essential steps:\n\n**Step 1: Product Qualification**\nNot all farm produce meets export standards. Key requirements include maximum moisture content, mycotoxin limits, pesticide residue levels, and microbial counts.\n\n**Step 2: NAFDAC Registration**\nAll food products for export must be registered with NAFDAC. The process takes 6-8 weeks and costs approximately ₦50,000.\n\n**Step 3: International Certifications**\nDepending on your target market:\n- EU: CE marking, EU organic certification, phytosanitary certificate\n- USA: USDA organic, FDA registration, FSVP compliance\n- Asia: Halal certification (for Muslim markets), JAS (Japan)\n\n**Step 4: Packaging and Labeling**\nExport packaging must meet international standards including lot traceability, nutritional labeling, and allergen declarations.\n\nAgriFlow's quality lab handles Steps 1 and 3, and our packaging facility covers Step 4.`,
    author: "Funke Adeyemi",
    date: "2026-10-20",
    category: "Business",
    readTime: "10 min read",
    image: "/images/hero-market.jpg",
  },
  {
    slug: "smallholder-finance",
    title: "Unlocking Finance for Smallholder Farmers: What's Working",
    excerpt: "From warehouse receipts to mobile-money crop insurance, innovative finance models are reaching Nigeria's 14 million farmers.",
    content: `Only 5% of Nigeria's smallholder farmers have access to formal credit. Without financing, they can't invest in improved seeds, fertilizer, or mechanization — keeping yields at a fraction of their potential.\n\nAgriFlow's farmer finance program uses three proven models:\n\n1. **Warehouse Receipt Finance**: Farmers deposit produce at our warehouses and receive up to 70% of its value as credit, with the produce as collateral.\n\n2. **Input Credit Scheme**: We provide seeds and fertilizer on credit at the start of the season, deducting costs at harvest.\n\n3. **Crop Insurance**: Weather-indexed insurance products distributed through mobile money, with automatic payouts when weather stations record adverse conditions.\n\nResults so far: 12,000 farmers financed, ₦3.2 billion disbursed, 97% repayment rate, 35% average yield increase.`,
    author: "Adaeze Okonkwo",
    date: "2026-10-12",
    category: "Finance",
    readTime: "6 min read",
    image: "/images/hero-harvest.jpg",
  },
];

export const weatherData: WeatherData = {
  location: "Lagos, Nigeria",
  temp: 31,
  humidity: 78,
  condition: "Partly Cloudy",
  rainfall: 2.4,
  soilMoisture: 65,
  uvIndex: 8,
  forecast: [
    { day: "Today", high: 33, low: 24, condition: "Partly Cloudy" },
    { day: "Wed", high: 32, low: 25, condition: "Thunderstorms" },
    { day: "Thu", high: 30, low: 23, condition: "Rain" },
    { day: "Fri", high: 31, low: 24, condition: "Cloudy" },
    { day: "Sat", high: 33, low: 25, condition: "Sunny" },
    { day: "Sun", high: 34, low: 26, condition: "Sunny" },
    { day: "Mon", high: 32, low: 24, condition: "Partly Cloudy" },
  ],
  alerts: [
    "Heavy rainfall expected Wednesday — secure harvested produce",
    "Soil moisture optimal for planting in northern zones",
  ],
};

export const faqs: FAQ[] = [
  { question: "How do I register as a farm supplier?", answer: "Visit our registration page and complete the farm verification form. Our team will conduct a site visit within 7 business days. Once verified, you'll receive access to list products on the marketplace.", category: "Getting Started" },
  { question: "What quality standards do you require?", answer: "All products must meet NAFDAC food safety standards at minimum. We test for mycotoxins, pesticide residues, moisture content, and microbial contamination. Products below threshold are rejected or directed to appropriate processing.", category: "Quality" },
  { question: "How does pricing work?", answer: "Prices are set by suppliers based on market rates, with AgriFlow providing price benchmarks. We charge a 5-8% platform fee on completed transactions. Premium pricing is available for organic and certified products.", category: "Pricing" },
  { question: "What processing services do you offer?", answer: "We operate 15 processing centers offering milling, cold storage, sorting and packaging, quality testing, drying, and oil extraction. All facilities are HACCP certified.", category: "Services" },
  { question: "How do payments work?", answer: "Buyers pay into an escrow account upon order confirmation. Funds are released to suppliers upon delivery confirmation and quality verification. We support bank transfer, mobile money, and card payments.", category: "Payments" },
  { question: "Do you handle logistics?", answer: "Yes, we operate a cold-chain logistics network covering all 36 states. Shipping costs are calculated based on weight, distance, and product type (ambient vs. cold chain).", category: "Logistics" },
  { question: "Can I export through AgriFlow?", answer: "Yes. Our quality lab provides export certification, and our logistics team handles port documentation, container loading, and customs clearance. We currently export to 12 countries.", category: "Export" },
  { question: "What is the minimum order quantity?", answer: "MOQ varies by product and supplier, typically starting at 1 ton for bulk commodities. Smaller quantities are available for premium and specialty products.", category: "Orders" },
  { question: "How do you ensure product traceability?", answer: "Every product on AgriFlow is tagged with a unique lot ID that tracks it from farm to processor. QR codes on packaging allow end consumers to verify origin, handling, and test results.", category: "Quality" },
  { question: "Do you offer financing for farmers?", answer: "Yes, through our warehouse receipt finance program, input credit scheme, and crop insurance partnerships. Eligible farmers can access up to 70% of their deposited produce value as credit.", category: "Finance" },
  { question: "What happens if a product fails quality testing?", answer: "Products that fail our quality tests are either directed to appropriate processing (e.g., milling substandard grain for animal feed) or returned to the supplier with a detailed report and recommendations.", category: "Quality" },
  { question: "How do I track my order?", answer: "Every order receives a tracking ID. Use the Order Tracking page or the AgriFlow mobile app to see real-time GPS location, temperature data, and estimated delivery time.", category: "Orders" },
  { question: "Is organic certification available?", answer: "We partner with international certification bodies to offer subsidized organic certification for qualifying farms. The program covers assessment, training, and annual renewal.", category: "Services" },
  { question: "How do I become a processing partner?", answer: "Processing facilities can apply through the Partnership page. We evaluate capacity, certifications, equipment condition, and location. Approved partners receive a steady stream of processing contracts.", category: "Partnership" },
  { question: "What data analytics do you provide?", answer: "Our dashboard provides real-time market prices, demand forecasts, seasonal trends, inventory levels, and farm performance metrics. Premium plans include AI-powered advisory services.", category: "Technology" },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For individual farmers and small cooperatives getting started.",
    features: [
      "List up to 10 products",
      "Basic marketplace access",
      "Standard quality testing",
      "Email support",
      "Monthly market reports",
      "Basic inventory tracking",
    ],
    highlighted: false,
    cta: "Get Started Free",
  },
  {
    name: "Professional",
    price: "₦25,000",
    period: "/month",
    description: "For growing farms and mid-size processors.",
    features: [
      "Unlimited product listings",
      "Priority marketplace placement",
      "Full quality lab access",
      "Cold storage discounts (15%)",
      "Real-time price alerts",
      "Advanced analytics dashboard",
      "Priority phone support",
      "Warehouse receipt finance",
      "Export documentation",
    ],
    highlighted: true,
    cta: "Start Professional",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large-scale operations and corporate buyers.",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom processing contracts",
      "API access for integration",
      "Bulk pricing guarantees",
      "Priority logistics scheduling",
      "AI-powered advisory",
      "White-label packaging",
      "24/7 premium support",
      "On-site quality inspections",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export const notifications: Notification[] = [
  { id: "n1", title: "New Order Received", message: "Kano Milling Corporation placed an order for 250 tons of Premium Maize.", type: "order", read: false, time: "2 hours ago" },
  { id: "n2", title: "Low Stock Alert", message: "Turmeric Powder is below minimum stock level (25 of 30 tons).", type: "stock", read: false, time: "4 hours ago" },
  { id: "n3", title: "Quality Test Complete", message: "Organic Brown Rice batch #OBR-2026-089 passed all 14 quality parameters.", type: "quality", read: false, time: "6 hours ago" },
  { id: "n4", title: "Order Delivered", message: "Order ORD-2026-004 delivered to SpiceWorld Nigeria successfully.", type: "order", read: true, time: "12 hours ago" },
  { id: "n5", title: "New Farm Onboarded", message: "Oyo Poultry Collective verified and added to the platform.", type: "farm", read: true, time: "1 day ago" },
  { id: "n6", title: "System Maintenance", message: "Scheduled maintenance window: Nov 22, 2am-4am WAT. Brief downtime expected.", type: "system", read: true, time: "1 day ago" },
  { id: "n7", title: "Payment Received", message: "₦7,360,000 received from Golden Foods International for ORD-2026-003.", type: "order", read: true, time: "2 days ago" },
  { id: "n8", title: "Out of Stock", message: "Fresh Plantain (Ondo Ripening Hub) is out of stock. Contact farm for restock ETA.", type: "stock", read: true, time: "3 days ago" },
];
