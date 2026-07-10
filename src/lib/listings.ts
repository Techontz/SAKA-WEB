export type Listing = {
    slug: string;
    title: string;
    location: string;
    image: string;
    purpose: "Rent" | "Sale" | "Lease";
    category: string;
    subcategory: string;
    beds: number;
    bathrooms: number;
    sqft: number;
    balconies?: number;
    doors?: number;
    parkings?: number;
    price: number;
    priceUnit?: string;
    description?: string;
    lat?: number;
    lng?: number;
    furnished?: boolean;
    verified?: boolean;
    createdAt?: string;
    popularity?: number;
  };
  
  const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;
  
  export const listings: Listing[] = [
    {
      slug: "masaki-studio-apartment-33-bq",
      title: "Masaki Studio Apartment – 33-BQ – Available for Lease",
      location: "Masaki, Dar es Salaam, Tanzania",
      image: img("1560448204-e02f11c3d0e2"),
      purpose: "Lease",
      category: "Listings",
      subcategory: "Apartments",
      beds: 0,
      bathrooms: 0,
      sqft: 1198,
      price: 165000,
      verified: true,
    },
    {
      slug: "masaki-studio-apartment-43-mb",
      title: "Masaki Studio Apartment – 43-MB – Available for Lease",
      location: "Masaki, Dar es Salaam, Tanzania",
      image: img("1522708323590-d24dbb6b0267"),
      purpose: "Lease",
      category: "Listings",
      subcategory: "Apartments",
      beds: 2,
      bathrooms: 2,
      sqft: 1259,
      price: 322000,
    },
    {
      slug: "masaki-studio-apartment-16-it",
      title: "Masaki Studio Apartment – 16-IT – Available for Lease",
      location: "Masaki, Dar es Salaam, Tanzania",
      image: img("1493809842364-78817add7ffb"),
      purpose: "Lease",
      category: "Listings",
      subcategory: "Apartments",
      beds: 1,
      bathrooms: 1,
      sqft: 978,
      price: 133000,
    },
    {
      slug: "upanga-hillside-room-87-ee",
      title: "Upanga Hillside Room – 87-EE – Available for Rent",
      location: "Upanga, Dar es Salaam, Tanzania",
      image: img("1567767292278-a4f21aa2d36e"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Rooms",
      beds: 1,
      bathrooms: 1,
      sqft: 1041,
      price: 350000,
      verified: true,
    },
    {
      slug: "upanga-hillside-room-62-eu",
      title: "Upanga Hillside Room – 62-EU – Available for Rent",
      location: "Upanga, Dar es Salaam, Tanzania",
      image: img("1556909114-f6e7ad7d3136"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Rooms",
      beds: 3,
      bathrooms: 2,
      sqft: 1629,
      price: 950000,
    },
    {
      slug: "upanga-hillside-room-34-wx",
      title: "Upanga Hillside Room – 34-WX – Available for Rent",
      location: "Upanga, Dar es Salaam, Tanzania",
      image: img("1552321554-5fefe8c9ef14"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Rooms",
      beds: 1,
      bathrooms: 1,
      sqft: 369,
      price: 310000,
    },
    {
      slug: "kariakoo-commercial-floor-81-xg",
      title: "Kariakoo Commercial Floor – 81-XG – Available for Sale",
      location: "Kariakoo, Dar es Salaam, Tanzania",
      image: img("1616486338812-3dadae4b4ace"),
      purpose: "Sale",
      category: "Listings",
      subcategory: "Plots",
      beds: 0,
      bathrooms: 0,
      sqft: 1160,
      price: 450000000,
    },
    {
      slug: "kariakoo-commercial-floor-86-iu",
      title: "Kariakoo Commercial Floor – 86-IU – Available for Sale",
      location: "Kariakoo, Dar es Salaam, Tanzania",
      image: img("1616594039964-ae9021a400a0"),
      purpose: "Sale",
      category: "Listings",
      subcategory: "Plots",
      beds: 0,
      bathrooms: 0,
      sqft: 504,
      price: 175000000,
    },
    {
      slug: "kariakoo-commercial-floor-89-je",
      title: "Kariakoo Commercial Floor – 89-JE – Available for Sale",
      location: "Kariakoo, Dar es Salaam, Tanzania",
      image: img("1552321554-5fefe8c9ef14"),
      purpose: "Sale",
      category: "Listings",
      subcategory: "Plots",
      beds: 0,
      bathrooms: 0,
      sqft: 279,
      price: 980000000,
    },
    {
      slug: "kariakoo-commercial-floor-64-qs",
      title: "Kariakoo Commercial Floor – 64-QS – Available for Sale",
      location: "Kariakoo, Dar es Salaam, Tanzania",
      image: img("1600585154340-be6161a56a0c"),
      purpose: "Sale",
      category: "Listings",
      subcategory: "Plots",
      beds: 0,
      bathrooms: 0,
      sqft: 933,
      price: 1050000000,
    },
    {
      slug: "mikocheni-hillside-house-77-vk",
      title: "Mikocheni Hillside House – 77-VK – Available for Rent",
      location: "Mikocheni, Dar es Salaam, Tanzania",
      image: img("1493809842364-78817add7ffb"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Houses",
      beds: 4,
      bathrooms: 3,
      sqft: 1537,
      balconies: 2,
      doors: 0,
      parkings: 0,
      price: 1100000,
    },
    {
      slug: "kinondoni-city-rental-room-23-hf",
      title: "Kinondoni City Rental Room – 23-HF – Available for Rent",
      location: "Kinondoni, Dar es Salaam, Tanzania",
      image: img("1556909114-f6e7ad7d3136"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Rooms",
      beds: 0,
      bathrooms: 0,
      sqft: 594,
      balconies: 0,
      doors: 0,
      parkings: 1,
      price: 780000,
    },
    {
      slug: "kinondoni-city-rental-room-87-gc",
      title: "Kinondoni City Rental Room – 87-GC – Available for Rent",
      location: "Kinondoni, Dar es Salaam, Tanzania",
      image: img("1522708323590-d24dbb6b0267"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Rooms",
      beds: 0,
      bathrooms: 0,
      sqft: 1169,
      balconies: 0,
      doors: 0,
      parkings: 1,
      price: 700000,
    },
    {
      slug: "posta-downtown-office-48-bb",
      title: "Posta Downtown Office – 48-BB – Available for Rent",
      location: "Posta, Dar es Salaam, Tanzania",
      image: img("1560448204-61dc36dc98c8"),
      purpose: "Rent",
      category: "Listings",
      subcategory: "Offices",
      beds: 0,
      bathrooms: 0,
      sqft: 861,
      balconies: 0,
      doors: 0,
      parkings: 0,
      price: 600000,
    },
    {
      slug: "ocean-road-residential-house-79-jl",
      title: "Ocean Road Residential House – 79-JL – Available for Lease",
      location: "Ocean Road, Dar es Salaam, Tanzania",
      image: img("1505691938895-1758d7feb511"),
      purpose: "Lease",
      category: "Listings",
      subcategory: "Houses",
      beds: 0,
      bathrooms: 0,
      sqft: 571,
      balconies: 0,
      doors: 0,
      parkings: 0,
      price: 375000,
    },
  ];
  
  export const slugify = (s: string) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  
  
  export type ListingCategory = {
    name: string;
    count: number;
    icon: string;
    image: string;
    subcategories: string[];
  };
  
  export type PublicCategory = {
    name: string;
    count: number;
    icon: string;
    image: string;
    samples: { name: string; image: string }[];
  };
  
  export const listingCategories: ListingCategory[] = [
    {
      name: "Listings",
      count: 126,
      icon: "🏠",
      image: img("1522708323590-d24dbb6b0267"),
      subcategories: [
        "Apartments",
        "Houses",
        "Rooms",
        "Flats",
        "Plots",
        "Commercial",
        "Offices",
        "Warehouses",
        "Hotels",
        "Hostels",
      ],
    },
  
    {
      name: "Vehicles",
      count: 92,
      icon: "🚗",
      image: img("1492144534655-ae79c964c9d7"),
      subcategories: [
        "Cars",
        "SUVs",
        "Motorcycles",
        "Trucks",
        "Buses",
        "Pickups",
        "Boats",
        "Spare Parts",
        "Tyres",
      ],
    },
  
    {
      name: "Electronics",
      count: 215,
      icon: "💻",
      image: img("1511707171634-5f897ff02aa9"),
      subcategories: [
        "Phones",
        "Laptops",
        "Desktop PCs",
        "Tablets",
        "Gaming",
        "TVs",
        "Cameras",
        "Accessories",
      ],
    },
  
    {
      name: "Furniture",
      count: 68,
      icon: "🛋️",
      image: img("1505693416388-ac5ce068fe85"),
      subcategories: [
        "Beds",
        "Sofas",
        "Dining",
        "Office Furniture",
        "Wardrobes",
        "Kitchen",
      ],
    },
  
    {
      name: "Fashion",
      count: 142,
      icon: "👕",
      image: img("1483985988355-763728e1935b"),
      subcategories: [
        "Men",
        "Women",
        "Kids",
        "Shoes",
        "Bags",
        "Jewelry",
        "Watches",
      ],
    },
  
    {
      name: "Jobs",
      count: 43,
      icon: "💼",
      image: img("1521791136064-7986c2920216"),
      subcategories: [
        "Full Time",
        "Part Time",
        "Remote",
        "Internships",
        "Freelance",
      ],
    },
  
    {
      name: "Services",
      count: 170,
      icon: "🛠️",
      image: img("1521791055366-0d553872125f"),
      subcategories: [
        "Cleaning",
        "Moving",
        "Repair",
        "Construction",
        "Plumbing",
        "Electrical",
        "Painting",
        "Photography",
      ],
    },
  
    {
      name: "Agriculture",
      count: 56,
      icon: "🌾",
      image: img("1464226184884-fa280b87c399"),
      subcategories: [
        "Livestock",
        "Seeds",
        "Machinery",
        "Fertilizers",
        "Animal Feed",
      ],
    },
  
    {
      name: "Pets",
      count: 34,
      icon: "🐕",
      image: img("1517849845537-4d257902454a"),
      subcategories: [
        "Dogs",
        "Cats",
        "Birds",
        "Fish",
        "Pet Food",
      ],
    },
  ];
  
  export const publicCategories: PublicCategory[] = [
    {
      name: "Hospitals", count: 24, icon: "🏥",
      image: img("1519494026892-80bbd2d6fd0d"),
      samples: [
        { name: "Muhimbili National Hospital", image: img("1587351021759-3e566b6af7cc") },
        { name: "Aga Khan Hospital", image: img("1516549655169-df83a0774514") },
        { name: "Regency Medical Centre", image: img("1538108149393-fbbd81895907") },
        { name: "TMJ Hospital", image: img("1584982751601-97dcc096659c") },
      ],
    },
    {
      name: "Banks", count: 18, icon: "🏦",
      image: img("1565514020179-026b92b2ed33"),
      samples: [
        { name: "CRDB Bank", image: img("1601597111158-2fceff292cdc") },
        { name: "NMB Bank", image: img("1541354329998-f4d9a9f9297f") },
        { name: "NBC Bank", image: img("1554224155-6726b3ff858f") },
        { name: "Stanbic Bank", image: img("1580519542036-c47de6196ba5") },
        { name: "Exim Bank", image: img("1526304640581-d334cdbbf45e") },
        { name: "Equity Bank", image: img("1559526324-4b87b5e36e44") },
      ],
    },
    {
      name: "Schools", count: 32, icon: "🏫",
      image: img("1580582932707-520aed937b7b"),
      samples: [
        { name: "Feza International School", image: img("1523240795612-9a054b0db644") },
        { name: "IST Dar es Salaam", image: img("1509062522246-3755977927d7") },
        { name: "Aga Khan Academy", image: img("1497633762265-9d179a990aa6") },
        { name: "Loyola High School", image: img("1544717305-2782549b5136") },
      ],
    },
    {
      name: "Pharmacies", count: 15, icon: "💊",
      image: img("1587854692152-cbe660dbde88"),
      samples: [
        { name: "Shoppers Pharmacy", image: img("1631549916768-4119b4123a21") },
        { name: "Medipharm", image: img("1471864190281-a93a3070b6de") },
        { name: "HealthPlus Pharmacy", image: img("1550572017-edd951b55104") },
        { name: "Sanofi Pharmacy", image: img("1585435557343-3b092031a831") },
      ],
    },
    {
      name: "Hotels", count: 21, icon: "🏨",
      image: img("1566073771259-6a8506099945"),
      samples: [
        { name: "Serena Hotel", image: img("1551882547-ff40c63fe5fa") },
        { name: "Hyatt Regency", image: img("1445019980597-93fa8acb246c") },
        { name: "Southern Sun", image: img("1571003123894-1f0594d2b5d9") },
        { name: "Golden Tulip", image: img("1520250497591-112f2f40a3f4") },
      ],
    },
    {
      name: "Restaurants", count: 40, icon: "🍽️",
      image: img("1517248135467-4c7edcad34c4"),
      samples: [
        { name: "The Waterfront", image: img("1466978913421-dad2ebd01d17") },
        { name: "Akemi Revolving", image: img("1552566626-52f8b828add9") },
        { name: "Cape Town Fish Market", image: img("1414235077428-338989a2e8c0") },
        { name: "Mamboz BBQ", image: img("1555396273-367ea4eb4db5") },
      ],
    },
    {
      name: "Petrol Stations", count: 12, icon: "⛽",
      image: img("1545459720-aac8509eb02c"),
      samples: [
        { name: "Puma Energy", image: img("1486006920555-c77dcf18193c") },
        { name: "Total Energies", image: img("1527018601619-a508a2be00cd") },
        { name: "Oryx", image: img("1567613155923-2717c19c4c17") },
        { name: "Engen", image: img("1550355291-bbee04a92027") },
      ],
    },
    {
      name: "Shopping Malls", count: 9, icon: "🛍️",
      image: img("1519567241046-7f570eee3ce6"),
      samples: [
        { name: "Mlimani City", image: img("1441986300917-64674bd600d8") },
        { name: "Mkuki House", image: img("1567958451986-2de427a4a0be") },
        { name: "GSM Mall", image: img("1481437156560-3205f6a55735") },
        { name: "Quality Center", image: img("1555529669-e69e7aa0ba9a") },
      ],
    },
  ];
  
  export const faqs = [
    {
      q: "How do I list my property for rent or sale?",
      a: "You can list your property by signing in to your account, going to the Listings section, and clicking Add Property. Fill in the details, upload photos, and set your pricing. Once submitted, our team will review and publish your listing.",
    },
    { q: "What is the typical rental process for tenants?", a: "Browse listings, contact the owner, schedule a viewing, submit an application, sign the lease, and move in after payment is confirmed." },
    { q: "How are payments and rent collection handled?", a: "All payments are processed securely through SAKA's integrated payment system, giving you receipts and reminders." },
    { q: "Can I schedule a property viewing?", a: "Yes. Every listing includes a schedule viewing button — pick a date and time that works, and the owner will confirm." },
    { q: "Who do I contact for maintenance or repairs?", a: "Once you are a tenant, log into your dashboard and open a maintenance request. Our team will dispatch a verified professional." },
  ];
  