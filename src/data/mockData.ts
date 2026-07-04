export interface Lender {
    id: string;
    name: string;
    isVerified: boolean;
    identityVerified: boolean; // New: AI Verification Status
    isSuperLender: boolean;
    rating: number;
    totalRentals: number;
    joinedDate: string;
    location: string;
    responseRate: string;
    image: string;
}

export interface Product {
    id: string;
    title: string;
    category: string;
    subcategory: string;
    description: string;
    dailyRate: number;
    image: string;
    images: string[];
    lenderId: string;
    location: string;
    rating: number;
    reviewCount: number;
    specs: Record<string, string>;
    accessories: string[];
    securityDeposit: number;
    blockedDates: Date[]; // Mock unavailable dates
    // New Architectural Fields
    insuranceAvailable?: boolean;
    deliveryAvailable?: boolean;
    isRentToOwn?: boolean;
    tryBeforeBuy?: boolean;
    weekendRate?: number; // Smart Pricing
    // New Hygiene & Safety Fields
    hygieneCertified?: boolean;
    kitIncludes?: string[];
    safetyNote?: string;
    damageWaiver?: number;
}

export interface CuratedKit {
    id: string;
    title: string;
    description: string;
    productIds: string[];
    totalRate: number;
    discountedRate: number;
    image: string;
}

export const MOCK_LENDERS: Record<string, Lender> = {
    "lender_1": {
        id: "lender_1",
        name: "Ali Khan",
        isVerified: true,
        identityVerified: true, // New
        isSuperLender: true,
        rating: 4.9,
        totalRentals: 45,
        joinedDate: "Jan 2023",
        location: "DHA Phase 6, Lahore",
        responseRate: "100%",
        image: "https://i.pravatar.cc/150?u=lender_1"
    },
    "lender_2": {
        id: "lender_2",
        name: "Sana Ahmed",
        isVerified: true,
        identityVerified: false, // New
        isSuperLender: false,
        rating: 4.7,
        totalRentals: 12,
        joinedDate: "Mar 2024",
        location: "F-10, Islamabad",
        responseRate: "90%",
        image: "https://i.pravatar.cc/150?u=lender_2"
    }
};

export const MOCK_PRODUCTS: Product[] = [
    {
        id: "prod_1",
        title: "Vintage Polaroid 600 Camera",
        category: "Cameras",
        subcategory: "Vintage",
        description: "Authentic 90s vintage Polaroid camera. Perfect for weddings, parties, and creating instant memories. Fully tested and working.",
        dailyRate: 2500,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_1",
        location: "DHA Phase 6, Lahore",
        rating: 4.9,
        reviewCount: 28,
        specs: {
            "Film Type": "600 Film",
            "Flash": "Built-in",
            "Focus": "Fixed"
        },
        accessories: ["Camera Strap", "1 Pack of Film (8 shots)"],
        securityDeposit: 8000,
        blockedDates: [],
        insuranceAvailable: true,
        deliveryAvailable: true,
        weekendRate: 3000
    },
    {
        id: "prod_2",
        title: "Boho Rattan Peacock Chair",
        category: "Furniture",
        subcategory: "Seating",
        description: "Statement peacock chair for events, photoshoots, or bridal showers. Adds a perfect bohemian touch to any setting.",
        dailyRate: 4500,
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1617104424032-b9bd6972d06f?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_2",
        location: "F-10, Islamabad",
        rating: 5.0,
        reviewCount: 15,
        specs: {
            "Material": "Natural Rattan",
            "Height": "5ft",
            "Style": "Bohemian"
        },
        accessories: ["Seat Cushion"],
        securityDeposit: 15000,
        blockedDates: []
    },

    {
        id: "prod_4",
        title: "Designer Emerald Evening Gown",
        category: "Fashion",
        subcategory: "Evening Wear",
        description: "Stunning emerald green evening gown with sequin details. Perfect for formal dinners and red carpet events.",
        dailyRate: 12000,
        image: "https://i.pinimg.com/1200x/64/58/7e/64587e1c77df37896f5c051b76e42024.jpg",
        images: [
            "https://i.pinimg.com/1200x/64/58/7e/64587e1c77df37896f5c051b76e42024.jpg",
            "https://i.pinimg.com/1200x/64/58/7e/64587e1c77df37896f5c051b76e42024.jpg"
        ],
        lenderId: "lender_2",
        location: "Blue Area, Islamabad",
        rating: 4.7,
        reviewCount: 8,
        specs: {
            "Size": "Medium (US 6-8)",
            "Fabric": "Silk Velvet",
            "Length": "Floor Length"
        },
        accessories: ["Garment Bag"],
        securityDeposit: 25000,
        blockedDates: []
    },
    {
        id: "prod_5",
        title: "Glamping Bell Tent (4M)",
        category: "Outdoors",
        subcategory: "Camping",
        description: "Luxury canvas bell tent for the ultimate glamping experience. Waterproof and spacious. Fits up to 4 people.",
        dailyRate: 7000,
        image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_1",
        location: "Margalla Hills, Islamabad",
        rating: 4.9,
        reviewCount: 19,
        specs: {
            "Diameter": "4 Meters",
            "Material": "Cotton Canvas",
            "Capacity": "4 People"
        },
        accessories: ["Ground Sheet", "Pegs & Mallet", "Carry Bag"],
        securityDeposit: 20000,
        blockedDates: []
    },
    {
        id: "prod_6",
        title: "Neon 'Better Together' Sign",
        category: "Events",
        subcategory: "Decor",
        description: "Warm white neon sign, perfect backdrop for weddings, engagements, and parties. USB powered and easy to hang.",
        dailyRate: 3000,
        image: "https://images.unsplash.com/photo-1563245372-f21727e5b919?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1563245372-f21727e5b919?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_2",
        location: "Clifton, Karachi",
        rating: 5.0,
        reviewCount: 35,
        specs: {
            "Dimensions": "30x15 inches",
            "Color": "Warm White",
            "Power": "USB / Adapter"
        },
        accessories: ["Mounting Kit", "Power Adapter"],
        securityDeposit: 5000,
        blockedDates: []
    },
    {
        id: "prod_7",
        title: "Marshall Stanmore II Speaker",
        category: "Electronics",
        subcategory: "Audio",
        description: "Classic Marshall design with powerful sound. Bluetooth connectivity. Great for house parties and gatherings.",
        dailyRate: 4000,
        image: "https://images.unsplash.com/photo-1620173273347-1af6b96c0964?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1620173273347-1af6b96c0964?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1588147649520-2df1496a40a5?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_1",
        location: "DHA, Karachi",
        rating: 4.8,
        reviewCount: 22,
        specs: {
            "Connectivity": "Bluetooth 5.0",
            "Power": "80 Watts",
            "Type": "Mains Powered"
        },
        accessories: ["Power Cord"],
        securityDeposit: 12000,
        blockedDates: []
    },
    {
        id: "prod_8",
        title: "GoPro Hero 11 Black",
        category: "Cameras",
        subcategory: "Action Cameras",
        description: "Capture your adventures in 5.3K video. Waterproof and rugged. Includes floating handle and chest mount.",
        dailyRate: 3000,
        image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&q=80&w=1000"
        ],
        lenderId: "lender_2",
        location: "Model Town, Lahore",
        rating: 4.9,
        reviewCount: 50,
        specs: {
            "Video": "5.3K 60fps",
            "Stabilization": "HyperSmooth 5.0",
            "Waterproof": "33ft (10m)"
        },
        accessories: ["Floating Handle", "Chest Mount", "3x Batteries", "Case"],
        securityDeposit: 15000,
        blockedDates: []
    },
    // --- FITNESS ---
    {
        id: "prod_9",
        title: "NordicTrack Commercial Treadmill",
        category: "Fitness",
        subcategory: "Cardio",
        description: "High-end commercial treadmill with incline/decline and iFit compatibility. Perfect for home workouts.",
        dailyRate: 1500,
        image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Lahore",
        rating: 4.8,
        reviewCount: 10,
        specs: { "Max Speed": "12 MPH", "Incline": "-3% to 15%" },
        accessories: ["Safety Key", "Floor Mat"],
        securityDeposit: 25000,
        blockedDates: []
    },
    {
        id: "prod_10",
        title: "Adjustable Bowflex Dumbbells (Pair)",
        category: "Fitness",
        subcategory: "Strength",
        description: "Space-saving adjustable dumbbells. Weight range from 5 to 52.5 lbs each. Durable and easy to use.",
        dailyRate: 800,
        image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "F-11, Islamabad",
        rating: 4.9,
        reviewCount: 25,
        specs: { "Weight Range": "5-52.5 lbs", "Material": "Steel/Plastic" },
        accessories: ["Dumbbell Stand"],
        securityDeposit: 10000,
        blockedDates: []
    },

    // --- TOOLS & DIY ---
    {
        id: "prod_11",
        title: "Bosch Professional Hammer Drill",
        category: "Tools",
        subcategory: "Power Tools",
        description: "Heavy-duty rotary hammer drill for concrete and masonry work. Includes carrying case and bits.",
        dailyRate: 1200,
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Johar Town, Lahore",
        rating: 4.7,
        reviewCount: 18,
        specs: { "Power": "800W", "Chuck Type": "SDS Plus" },
        accessories: ["Drill Bits Set", "Depth Stop"],
        securityDeposit: 8000,
        blockedDates: []
    },
    {
        id: "prod_12",
        title: "Aluminum Extension Ladder (24ft)",
        category: "Tools",
        subcategory: "Equipment",
        description: "Lightweight yet sturdy aluminum extension ladder. Industrial grade, suitable for painting and repairs.",
        dailyRate: 600,
        image: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "G-10, Islamabad",
        rating: 5.0,
        reviewCount: 8,
        specs: { "Height": "24 ft", "Load Capacity": "300 lbs" },
        accessories: ["Stabilizers"],
        securityDeposit: 5000,
        blockedDates: []
    },

    // --- MUSICAL INSTRUMENTS ---
    {
        id: "prod_13",
        title: "Yamaha Acoustic Guitar",
        category: "Musical Instruments",
        subcategory: "Guitars",
        description: "Classic Yamaha F310 acoustic guitar. Rich sound and comfortable action. Great for beginners and pros.",
        dailyRate: 500,
        image: "https://images.unsplash.com/photo-1510915361894-3a6254764120?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1510915361894-3a6254764120?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Karachi",
        rating: 4.6,
        reviewCount: 30,
        specs: { "Top Wood": "Spruce", "Body Shape": "Dreadnought" },
        accessories: ["Gig Bag", "Capo", "Picks"],
        securityDeposit: 10000,
        blockedDates: []
    },
    {
        id: "prod_14",
        title: "Roland Digital Piano (88 Keys)",
        category: "Musical Instruments",
        subcategory: "Keyboards",
        description: "Portable digital piano with weighted keys and realistic grand piano tone. Built-in speakers.",
        dailyRate: 2000,
        image: "https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Bahria Town, Islamabad",
        rating: 4.9,
        reviewCount: 12,
        specs: { "Keys": "88 Weighted", "Polyphony": "128 Notes" },
        accessories: ["Sustain Pedal", "Stand", "Power Adapter"],
        securityDeposit: 30000,
        blockedDates: []
    },

    // --- BABY & KIDS ---
    {
        id: "prod_15",
        title: "Doona Car Seat & Stroller",
        category: "Baby & Kids",
        subcategory: "Gear",
        description: "The world's first complete and fully integrated travel system. Converts from car seat to stroller in seconds.",
        dailyRate: 1500,
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Askari 11, Lahore",
        rating: 5.0,
        reviewCount: 40,
        specs: { "Color": "Nitro Black", "Child Weight": "4-35 lbs" },
        accessories: ["Vehicle Seat Protector", "Infant Insert"],
        securityDeposit: 20000,
        blockedDates: []
    },

    // --- MORE ELECTRONICS ---
    {
        id: "prod_16",
        title: "Apple MacBook Pro M1 Max",
        category: "Electronics",
        subcategory: "Laptops",
        description: "Powerhouse laptop for creative professionals. 16-inch Liquid Retina XDR display.",
        dailyRate: 5000,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Lahore",
        rating: 5.0,
        reviewCount: 5,
        specs: { "Chip": "M1 Max", "RAM": "32GB", "SSD": "1TB" },
        accessories: ["MagSafe Charger", "Sleeve"],
        securityDeposit: 150000,
        blockedDates: []
    },

    // --- MORE FURNITURE ---
    {
        id: "prod_17",
        title: "Vintage Chesterfield Sofa (3-Seater)",
        category: "Furniture",
        subcategory: "Seating",
        description: "Classic brown leather Chesterfield sofa. Adds a touch of elegance to any shoot or event lounge area.",
        dailyRate: 6000,
        image: "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Gulberg, Lahore",
        rating: 4.8,
        reviewCount: 9,
        specs: { "Material": "Genuine Leather", "Color": "Cognac Brown" },
        accessories: ["Transport Covers"],
        securityDeposit: 40000,
        blockedDates: []
    },
    // --- MORE CAMERAS ---
    {
        id: "prod_18",
        title: "DJI Mavic 3 Cine Drone",
        category: "Cameras",
        subcategory: "Drones",
        description: "Professional drone with Hasselblad camera. 5.1K ProRes video recording. Omnidirectional obstacle sensing.",
        dailyRate: 10000,
        image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Karachi",
        rating: 4.9,
        reviewCount: 15,
        specs: { "Video": "5.1K ProRes", "Flight Time": "46 Mins" },
        accessories: ["RC Pro Controller", "3x Batteries", "ND Filters"],
        securityDeposit: 100000,
        blockedDates: []
    },
    // --- GAMING CDs ---
    {
        id: "prod_19",
        title: "God of War Ragnarök (PS5)",
        category: "Gaming",
        subcategory: "Games",
        description: "Experience the epic journey of Kratos and Atreus. PS5 version with stunning 4K visuals and haptic feedback.",
        dailyRate: 300,
        image: "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Lahore",
        rating: 5.0,
        reviewCount: 45,
        specs: { "Platform": "PS5", "Genre": "Action/Adventure" },
        accessories: [],
        securityDeposit: 8000,
        blockedDates: []
    },
    {
        id: "prod_20",
        title: "Marvel's Spider-Man 2 (PS5)",
        category: "Gaming",
        subcategory: "Games",
        description: "Swing through New York as Peter Parker and Miles Morales. The latest blockbuster game for PlayStation 5.",
        dailyRate: 350,
        image: "https://images.unsplash.com/photo-1620330663471-1d54238e5550?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1620330663471-1d54238e5550?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "F-10, Islamabad",
        rating: 4.9,
        reviewCount: 32,
        specs: { "Platform": "PS5", "Genre": "Action" },
        accessories: [],
        securityDeposit: 9000,
        blockedDates: []
    },
    {
        id: "prod_21",
        title: "Call of Duty: Modern Warfare III (PS5)",
        category: "Gaming",
        subcategory: "Games",
        description: "The latest installment in the COD franchise. Multiplayer, Zombies, and Campaign modes available.",
        dailyRate: 300,
        image: "https://images.unsplash.com/photo-1616047006789-b7af5528c04b?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1616047006789-b7af5528c04b?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Gulberg, Lahore",
        rating: 4.7,
        reviewCount: 20,
        specs: { "Platform": "PS5", "Genre": "Shooter" },
        accessories: [],
        securityDeposit: 8000,
        blockedDates: []
    },

    // --- WEDDING ATTIRE (Bridal & Groom) ---
    {
        id: "prod_22",
        title: "Deep Red Heavy Bridal Lehenga",
        category: "Fashion",
        subcategory: "Bridal",
        description: "Traditional deep red bridal lehenga with intricate gold zardozi work. Includes heavy dupatta and pouch.",
        dailyRate: 25000,
        image: "https://www.pinterest.com/pin/7881368094728840/",
        images: ["https://www.pinterest.com/pin/7881368094728840/"],
        lenderId: "lender_2",
        location: "Bahria Town, Islamabad",
        rating: 5.0,
        reviewCount: 3,
        specs: { "Color": "Deep Red", "Work": "Zardozi/Handwork", "Size": "Custom/Adjustable" },
        accessories: ["Matching Pouch", "Heavy Dupatta"],
        securityDeposit: 100000,
        blockedDates: []
    },
    {
        id: "prod_23",
        title: "Pastel Pink Walima Maxi",
        category: "Fashion",
        subcategory: "Bridal",
        description: "Elegant pastel pink maxi dress for Walima reception. Soft net fabric with silver stone work.",
        dailyRate: 18000,
        image: "https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "DHA, Lahore",
        rating: 4.8,
        reviewCount: 6,
        specs: { "Color": "Pastel Pink", "Fabric": "Net/Silk" },
        accessories: ["Dupatta"],
        securityDeposit: 50000,
        blockedDates: []
    },
    {
        id: "prod_24",
        title: "Royal Gold Sherwani for Groom",
        category: "Fashion",
        subcategory: "Groom",
        description: "Premium gold embellished sherwani for grooms. Comes with matching turban (kulla) and khussa.",
        dailyRate: 15000,
        image: "https://www.pinterest.com/pin/633387442232651/",
        images: ["https://www.pinterest.com/pin/633387442232651/"],
        lenderId: "lender_2",
        location: "Blue Area, Islamabad",
        rating: 4.9,
        reviewCount: 10,
        specs: { "Color": "Gold/Beige", "Size": "Medium (38-40)" },
        accessories: ["Turban (Kulla)", "Khussa Shoes"],
        securityDeposit: 40000,
        blockedDates: []
    },
    {
        id: "prod_25",
        title: "Navy Blue Prince Coat Set",
        category: "Fashion",
        subcategory: "Groom",
        description: "Modern navy blue prince coat with brass buttons. Perfect for Mehndi or reception events.",
        dailyRate: 8000,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c47e356?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1594938298603-c8148c47e356?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Johar Town, Lahore",
        rating: 4.7,
        reviewCount: 15,
        specs: { "Color": "Navy Blue", "Style": "Prince Coat" },
        accessories: ["Pocket Square"],
        securityDeposit: 20000,
        blockedDates: []
    },
    // --- New "For Her" & Aesthetic Items ---
    {
        id: "p_boho_wedding_arch",
        title: "Boho Rattan Wedding Arch",
        category: "Events",
        subcategory: "Wedding Supplies",
        description: "Stunning handcrafted rattan arch perfect for boho weddings or photo backdrops. Easy to assemble.",
        dailyRate: 5000,
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_3",
        location: "DHA, Lahore",
        rating: 4.9,
        reviewCount: 22,
        specs: { "Material": "Natural Rattan", "Height": "7ft", "Width": "5ft" },
        accessories: ["Assembly Hardware", "Sandbags for stability"],
        securityDeposit: 15000,
        blockedDates: [],
        weekendRate: 6000,
        hygieneCertified: true,
        safetyNote: "For indoor or covered outdoor use only. Avoid rain."
    },
    {
        id: "p_dyson_airwrap",
        title: "Dyson Airwrap Complete Long",
        category: "Beauty",
        subcategory: "High-End Tools",
        description: "Style your hair without extreme heat. Includes all attachments for curling, smoothing, and volumizing.",
        dailyRate: 3000,
        image: "https://images.unsplash.com/photo-1629363071379-99071068e4c0?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1629363071379-99071068e4c0?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_4",
        location: "Gulberg, Lahore",
        rating: 5.0,
        reviewCount: 45,
        specs: { "Color": "Prussian Blue", "Warranty": "Official" },
        accessories: ["Storage Case", "Filter Cleaning Brush", "6 Attachments"],
        securityDeposit: 35000,
        blockedDates: [],
        hygieneCertified: true,
        safetyNote: "Professionally sanitized between rentals. Do not use near water.",
        kitIncludes: ["Pre-styling dryer", "30mm barrels", "40mm barrels", "Soft smoothing brush", "Firm smoothing brush", "Round volumizing brush"]
    },
    {
        id: "p_luxury_picnic",
        title: "Luxury Boho Picnic Setup for 6",
        category: "Events",
        subcategory: "Party Kits",
        description: "Everything you need for an Instagram-worthy picnic. Low tables, rugs, cushions, and table setting.",
        dailyRate: 12000,
        image: "https://images.unsplash.com/photo-1549887552-93f8fe2080a5?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1549887552-93f8fe2080a5?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_3",
        location: "Bahria Town, Lahore",
        rating: 4.8,
        reviewCount: 18,
        specs: { "Guests": "6", "Theme": "Neutral/Boho" },
        accessories: ["Low Tables", "Rugs", "Pillows", "Table Runner", "Placemats"],
        securityDeposit: 20000,
        blockedDates: [],
        hygieneCertified: true,
        kitIncludes: ["2 Low Tables", "3 Large Rugs", "12 Cushions", "Table Decor Set"]
    },
    {
        id: "p_designer_clutch",
        title: "YSL Cassandre Clutch - Gold Hardware",
        category: "Fashion",
        subcategory: "Designer Handbags & Accessories",
        description: "The perfect accessory for weddings and formal events. Classic black leather with gold hardware.",
        dailyRate: 4500,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_4",
        location: "Model Town, Lahore",
        rating: 5.0,
        reviewCount: 12,
        specs: { "Brand": "Saint Laurent", "Condition": "Like New", "Color": "Black" },
        accessories: ["Dust Bag", "Authenticity Card"],
        securityDeposit: 50000,
        blockedDates: [],
        hygieneCertified: true,
        damageWaiver: 1000
    },

    // --- New "For Boys" & Spec Items ---
    {
        id: "p_ps5_bundle",
        title: "PS5 Ultimate Gaming Bundle",
        category: "Gaming",
        subcategory: "Consoles",
        description: "PlayStation 5 Disc Edition with 4 controllers and top games. Perfect for game nights.",
        dailyRate: 3500,
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Cantt, Lahore",
        rating: 4.9,
        reviewCount: 56,
        specs: { "Storage": "825GB", "Controllers": "4" },
        accessories: ["4 DualSense Controllers", "Teaching Station", "HDMI 2.1 Cable"],
        securityDeposit: 40000,
        blockedDates: [],
        kitIncludes: ["PS5 Console", "FIFA 24", "Call of Duty", "Spider-Man 2", "Tekken 8"]
    },
    {
        id: "p_racing_sim",
        title: "Logitech G29 Racing Simulator Seat",
        category: "Gaming",
        subcategory: "Simulators",
        description: "Full racing cockpit with Logitech G29 wheel, pedals, and shifter. Compatible with PS5/PC.",
        dailyRate: 4000,
        image: "https://images.unsplash.com/photo-1616588589676-60b30c3c67c1?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1616588589676-60b30c3c67c1?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Wapda Town, Lahore",
        rating: 4.8,
        reviewCount: 9,
        specs: { "Wheel": "Logitech G29", "Chair": "Bucket Seat" },
        accessories: ["Shifter Mount", "Anti-slip mat"],
        securityDeposit: 30000,
        blockedDates: []
    },
    {
        id: "p_pressure_washer",
        title: "Karcher K5 Pressure Washer",
        category: "Heavy Equipment",
        subcategory: "Cleaning Machines",
        description: "High-pressure washer ideal for cleaning cars, patios, and driveways. Features varying pressure modes.",
        dailyRate: 2000,
        image: "https://images.unsplash.com/photo-1605282245974-9a13a8080f4f?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1605282245974-9a13a8080f4f?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Johar Town, Lahore",
        rating: 4.6,
        reviewCount: 31,
        specs: { "Pressure": "2100 PSI", "Power": "Electric" },
        accessories: ["Dirt Blaster Lance", "Vario Spray Lance", "Detergent bottle"],
        securityDeposit: 10000,
        blockedDates: []
    },
    {
        id: "p_man_cave_neon",
        title: "Custom Neon Sign - 'Good Vibes Only'",
        category: "Events",
        subcategory: "Man Cave",
        description: "Add a cool vibe to your party or man cave setup. 3ft wide, warm white LED neon.",
        dailyRate: 1500,
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_3",
        location: "DHA, Lahore",
        rating: 4.7,
        reviewCount: 14,
        specs: { "Size": "36x12 inches", "Color": "Warm White" },
        accessories: ["Mounting Chains", "Power Adapter"],
        securityDeposit: 5000,
        blockedDates: []
    }
];

export const CATEGORY_HIERARCHY: Record<string, string[]> = {
    'Real Estate': ['Vacation Rentals', 'Mid-Term Rentals', 'Office Space', 'Meeting Rooms', 'Retail Space', 'Party Venues', 'Film Locations', 'Storage Units', 'Parking'],

    'Gaming': ['Consoles', 'Games', 'Premium Gaming Gear', 'Streaming & Content Creation', 'Gaming Accessories', 'Simulators'],
    'Sports & Recreation': ['Bicycles', 'Water Sports', 'Winter Sports', 'Team Sports', 'Golf', 'Boxing & MMA', 'Agility Training'],
    'Professional & Creative': ['Photography Lighting', 'Video Equipment', '3D Printers', 'Art Supplies', 'Skill Development Kits'],
    'Vehicles': ['Cars', 'Bikes', 'Scooters & E-bikes', 'RVs & Campervans', 'Trailers', 'Boats', 'Watercraft', 'Roof Racks', 'ATVs & Dirt Bikes', 'Auto Enthusiast Gear'],
    'Outdoors': ['Camping', 'Grills & BBQ', 'Lawn & Garden', 'Hiking Gear', 'Camp Kitchen', 'Fishing Gear', 'Paintball & Airsoft'],
    'Office & Work': ['Office Furniture', 'Presentation Equipment', 'Conference Room Sets', 'Printers & Scanners', 'Workstations'],
    'Heavy Equipment': ['Construction Machinery', 'Specialized Tools', 'Gardening Equipment', 'Cleaning Machines', 'Moving Equipment', 'Welding & Generators'],
    'Tools': ['Power Tools', 'Equipment', 'Workshop & Garage', 'Automotive Tools', 'Home Improvement'],
    'Musical Instruments': ['Guitars', 'Keyboards', 'Drums & Percussion', 'DJ & Turntables', 'PA Systems'],
    'Entertainment': ['Board Games & Puzzles', 'Karaoke', 'VR Headsets', 'Streaming Equipment', 'Home Theater', 'Hobbies & Collecting'],
    'Fashion': ['Evening Wear', 'Bridal', 'Groom', 'Designer Handbags & Accessories', 'Jewelry & Watches', 'Maternity & Nursing Wear', 'Costumes & Cosplay', 'Cultural Wear', 'Men\'s Formal', 'Men\'s Casual', 'Men\'s Costumes'],
    'Events': ['Decor', 'Wedding Supplies', 'Party Kits', 'Party Equipment', 'Photo Booths', 'Audio & Lighting', 'Tents & Canopies', 'Fun & Games', 'Bachelor Party', 'Man Cave', 'Tailgating'],
    'Health & Wellness': ['Mobility', 'Patient Care', 'Wellness & Recovery', 'Massage & Therapy', 'Meditation', 'Physical Therapy'],
    'Pet Supplies': ['Carriers & Travel', 'Grooming', 'Playpens', 'Furniture'],
    'Seasonal': ['Holiday Decorations', 'Seasonal Tools', 'Patio Furniture'],
    'Storage Solutions': ['Storage Containers', 'Shelving Units'],
    'Beauty': ['Hair & Styling', 'High-End Tools', 'Makeup Kits & Lashes', 'Spa & Skincare Devices'],
    'Fitness': ['Cardio', 'Strength', 'Women\'s Wellness', 'Home Gym', 'Recovery Tools'],
    'Baby & Kids': ['Gear', 'Girls\' Play & Dress-Up', 'Boys\' Active Play', 'Educational & Building', 'Robotics'],
    'Cameras': ['Vintage', 'Action Cameras', 'Drones'],
    'Furniture': ['Seating']
};

// Added via request
MOCK_PRODUCTS.push({
    id: "prod_dslr_kit",
    title: "DSLR camera kit",
    category: "Cameras",
    subcategory: "Digital SLR",
    description: "Capture every moment in stunning clarity with this all-in-one DSLR camera kit. perfect for photography enthusiasts and professionals.",
    dailyRate: 9998,
    image: "https://i.pinimg.com/736x/53/e1/e8/53e1e8f01bfb9205c1a45e7e2b95a98b.jpg",
    images: ["https://i.pinimg.com/736x/53/e1/e8/53e1e8f01bfb9205c1a45e7e2b95a98b.jpg"],
    lenderId: "lender_1",
    location: "DHA, Lahore",
    rating: 4.8,
    reviewCount: 5,
    specs: {
        "Resolution": "24.2 MP",
        "Lens": "18-55mm Kit Lens",
        "ISO": "100-25600"
    },
    accessories: ["Lens Cap", "Strap", "Charger"],
    securityDeposit: 50000,
    blockedDates: []
});

MOCK_PRODUCTS.push(
    // 1. Real Estate
    {
        id: "p_vacation_rental",
        title: "Modern 2-Bed Aprt in Murree",
        category: "Real Estate",
        subcategory: "Vacation Rentals",
        description: "Cozy apartment with mountain views. 5 mins walk from Mall Road. Perfect for families.",
        dailyRate: 15000,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Murree",
        rating: 4.8,
        reviewCount: 12,
        specs: { "Table": "4 Person", "Bedrooms": "2", "Wifi": "Yes" },
        accessories: ["Heater", "Blankets"],
        securityDeposit: 5000,
        blockedDates: []
    },
    // 2. Sports & Recreation
    {
        id: "p_mountain_bike",
        title: "Trek Marlin 7 Mountain Bike",
        category: "Sports & Recreation",
        subcategory: "Bicycles",
        description: "High-performance mountain bike for trails and city riding. Hydraulic disc brakes.",
        dailyRate: 2000,
        image: "https://images.unsplash.com/photo-1576435728678-be95e39e83d3?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1576435728678-be95e39e83d3?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Islamabad",
        rating: 4.9,
        reviewCount: 8,
        specs: { "Frame Size": "Medium", "Wheels": "29 inch" },
        accessories: ["Helmet", "Lock"],
        securityDeposit: 15000,
        blockedDates: []
    },
    // 3. Professional & Creative
    {
        id: "p_3d_printer",
        title: "Creality Ender 3 V2 3D Printer",
        category: "Professional & Creative",
        subcategory: "3D Printers",
        description: "Reliable FDM 3D printer for prototyping and hobbies. Easy to use.",
        dailyRate: 1500,
        image: "https://images.unsplash.com/photo-1631541909061-71e349d1f203?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1631541909061-71e349d1f203?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Lahore",
        rating: 4.7,
        reviewCount: 5,
        specs: { "Build Volume": "220x220x250mm", "Material": "PLA/PETG" },
        accessories: ["Scraper", "PLA Sample"],
        securityDeposit: 10000,
        blockedDates: []
    },
    // 4. Vehicles
    {
        id: "p_vespa",
        title: "Vintage Vespa Scooter",
        category: "Vehicles",
        subcategory: "Scooters & E-bikes",
        description: "Classic Italian style scooter. Great for city tours and photoshoots.",
        dailyRate: 3000,
        image: "https://images.unsplash.com/photo-1487960116145-0c87c02d9d74?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1487960116145-0c87c02d9d74?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Lahore",
        rating: 5.0,
        reviewCount: 15,
        specs: { "Engine": "150cc", "Color": "Cream" },
        accessories: ["Helmet"],
        securityDeposit: 50000,
        blockedDates: []
    },
    // 5. Office & Work
    {
        id: "p_ergo_chair",
        title: "Herman Miller Aeron Chair",
        category: "Office & Work",
        subcategory: "Office Furniture",
        description: "The ultimate ergonomic office chair. Perfect for long work-from-home sessions.",
        dailyRate: 2500,
        image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Karachi",
        rating: 4.9,
        reviewCount: 30,
        specs: { "Size": "B", "Color": "Graphite" },
        accessories: [],
        securityDeposit: 40000,
        blockedDates: []
    },
    // 6. Entertainment
    {
        id: "p_vr_headset",
        title: "Meta Quest 3 VR Headset",
        category: "Entertainment",
        subcategory: "VR Headsets",
        description: "Immersive mixed reality headset. Play games, watch movies, and explore virtual worlds.",
        dailyRate: 3500,
        image: "https://images.unsplash.com/photo-1622979135228-5b1ed3172080?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1622979135228-5b1ed3172080?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Islamabad",
        rating: 5.0,
        reviewCount: 10,
        specs: { "Storage": "128GB", "Resolution": "4K+" },
        accessories: ["Controllers", "Charger"],
        securityDeposit: 25000,
        blockedDates: []
    },
    // 7. Health & Wellness
    {
        id: "p_massage_gun",
        title: "Theragun Pro Percussive Therapy",
        category: "Health & Wellness",
        subcategory: "Massage & Therapy",
        description: "Professional-grade deep muscle treatment. Relieve stress and tension.",
        dailyRate: 1500,
        image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Lahore",
        rating: 4.8,
        reviewCount: 6,
        specs: { "Speed": "5 Speeds", "Force": "60 lbs" },
        accessories: ["Attachments", "Case"],
        securityDeposit: 15000,
        blockedDates: [],
        hygieneCertified: true
    },
    // 8. Pet Supplies
    {
        id: "p_pet_travel_carrier",
        title: "Airline Approved Pet Carrier",
        category: "Pet Supplies",
        subcategory: "Carriers & Travel",
        description: "Safe and comfortable travel carrier for cats and small dogs. Ventilated and secure.",
        dailyRate: 500,
        image: "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "Islamabad",
        rating: 4.7,
        reviewCount: 4,
        specs: { "Size": "Medium", "Max Weight": "15 lbs" },
        accessories: ["Fleece Bed"],
        securityDeposit: 3000,
        blockedDates: [],
        hygieneCertified: true
    },
    // 9. Seasonal
    {
        id: "p_xmas_tree",
        title: "6ft Artificial Christmas Tree",
        category: "Seasonal",
        subcategory: "Holiday Decorations",
        description: "Lush and realistic artificial tree. Pre-lit with warm white LEDs. Easy setup.",
        dailyRate: 1000,
        image: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Lahore",
        rating: 5.0,
        reviewCount: 20,
        specs: { "Height": "6 ft", "Lights": "LED" },
        accessories: ["Stand", "Storage Bag"],
        securityDeposit: 5000,
        blockedDates: []
    },
    // 10. Storage Solutions
    {
        id: "p_moving_crates",
        title: "Plastic Moving Crates (Set of 10)",
        category: "Storage Solutions",
        subcategory: "Storage Containers",
        description: "Durable stackable crates for moving or storage. Better than cardboard boxes.",
        dailyRate: 500,
        image: "https://images.unsplash.com/photo-1584564515942-rbrb?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1584564515942-rbrb?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_3",
        location: "Karachi",
        rating: 4.8,
        reviewCount: 3,
        specs: { "Volume": "50L", "Material": "Plastic" },
        accessories: ["Lids", "Dolly"],
        securityDeposit: 4000,
        blockedDates: []
    },
    // 11. Gaming PCs

);

MOCK_PRODUCTS.push(
    // 12. Heavy Equipment - Construction
    {
        id: "p_excavator_mini",
        title: "Bobcat E10 Compact Excavator",
        category: "Heavy Equipment",
        subcategory: "Construction Machinery",
        description: "Compact excavator ideal for tight spaces. easy to transport and operate suitable for small landscaping jobs.",
        dailyRate: 15000,
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560eb3e?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1579621970563-ebec7560eb3e?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_1",
        location: "Industrial Area, Lahore",
        rating: 4.9,
        reviewCount: 4,
        specs: { "Weight": "1.2 Ton", "Dig Depth": "4ft" },
        accessories: ["Bucket Set", "Trailer"],
        securityDeposit: 200000,
        blockedDates: []
    },
    // 13. Entertainment - Board Games
    {
        id: "p_catan_3d",
        title: "Catan 3D Edition Board Game",
        category: "Entertainment",
        subcategory: "Board Games & Puzzles",
        description: "Premium 3D collector's edition of the classic strategy game Catan. Immersive experience for game nights.",
        dailyRate: 1000,
        image: "https://images.unsplash.com/photo-1610890716271-e7466f982823?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1610890716271-e7466f982823?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_2",
        location: "DHA, Karachi",
        rating: 5.0,
        reviewCount: 25,
        specs: { "Players": "3-4", "Age": "10+" },
        accessories: [],
        securityDeposit: 15000,
        blockedDates: []
    },
    // 14. Professional & Creative - Video
    {
        id: "p_red_komodo",
        title: "RED Komodo 6K Cinema Camera",
        category: "Professional & Creative",
        subcategory: "Video Equipment",
        description: "Compact cinema camera capable of 6K recording. Global shutter sensor for capturing fast motion perfectly.",
        dailyRate: 25000,
        image: "https://images.unsplash.com/photo-1606323527374-1246d6e193fb?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1606323527374-1246d6e193fb?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_3",
        location: "Islamabad",
        rating: 5.0,
        reviewCount: 8,
        specs: { "Resolution": "6K", "Mount": "RF Mount" },
        accessories: ["CFast Cards", "V-Mount Batteries", "Monitor"],
        securityDeposit: 300000,
        blockedDates: []
    },
    // 15. Vehicles - Cars
    {
        id: "p_convertible_mustang",
        title: "Ford Mustang GT Convertible",
        category: "Vehicles",
        subcategory: "Cars",
        description: "Experience the open road in this V8 muscle car. Perfect for weddings or weekend getaways.",
        dailyRate: 35000,
        image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=1000",
        images: ["https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=1000"],
        lenderId: "lender_4",
        location: "Lahore",
        rating: 4.8,
        reviewCount: 15,
        specs: { "Engine": "5.0L V8", "Transmission": "Automatic" },
        accessories: ["Insurance Included"],
        securityDeposit: 100000,
        blockedDates: []
    }
);
