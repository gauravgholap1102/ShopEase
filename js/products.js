/**
 * ShopEase - Products Database
 * Static array containing product details.
 */

const products = [
    {
        id: 1,
        title: "AeroSound Max Headphones",
        price: 299.99,
        category: "electronics",
        rating: 4.8,
        ratingCount: 142,
        image: "images/electronics.jpg",
        description: "Experience premium active noise cancellation, high-fidelity wireless audio, and soft cushion comfort for long listening sessions."
    },
    {
        id: 2,
        title: "LiteWatch Pro Sport",
        price: 199.99,
        category: "electronics",
        rating: 4.5,
        ratingCount: 89,
        image: "images/hero.jpg",
        description: "Track your workouts, check notifications, monitor heart rate, and enjoy 7-day battery life with this sleek smartwatch."
    },
    {
        id: 3,
        title: "ChromaKey Mechanical Keyboard",
        price: 129.99,
        category: "electronics",
        rating: 4.7,
        ratingCount: 65,
        image: "images/hero.jpg",
        description: "Tactile mechanical switches, customizable RGB backlighting, and a solid aluminum top frame for ultimate typing precision."
    },
    {
        id: 4,
        title: "NovaSmart Assistant Speaker",
        price: 79.99,
        category: "electronics",
        rating: 4.3,
        ratingCount: 210,
        image: "images/electronics.jpg",
        description: "Voice-activated smart home companion featuring room-filling sound, smart assistant integration, and elegant design."
    },
    {
        id: 5,
        title: "Classic Cotton Trench Coat",
        price: 149.99,
        category: "fashion",
        rating: 4.6,
        ratingCount: 77,
        image: "images/fashion.jpg",
        description: "Double-breasted timeless silhouette crafted from breathable water-resistant cotton blend, perfect for layering."
    },
    {
        id: 6,
        title: "Heritage Leather Handbag",
        price: 89.99,
        category: "fashion",
        rating: 4.4,
        ratingCount: 54,
        image: "images/fashion.jpg",
        description: "Premium full-grain leather handbag with structured handles, adjustable shoulder strap, and multiple internal pockets."
    },
    {
        id: 7,
        title: "Urban Street Sneakers",
        price: 79.99,
        category: "fashion",
        rating: 4.2,
        ratingCount: 118,
        image: "images/fashion.jpg",
        description: "Retro-inspired lifestyle sneakers with cushioned midsoles and durable rubber outsoles for day-long street style."
    },
    {
        id: 8,
        title: "Woolen Knit Beanie & Scarf Set",
        price: 34.99,
        category: "fashion",
        rating: 4.5,
        ratingCount: 43,
        image: "images/fashion.jpg",
        description: "Soft, cozy ribbed merino wool-blend set designed to keep you warm and stylish during the coldest seasons."
    },
    {
        id: 9,
        title: "Ceramic Pampas Vase",
        price: 45.00,
        category: "home-decor",
        rating: 4.8,
        ratingCount: 32,
        image: "images/decor.jpg",
        description: "Elegant textured ceramic vase with a warm off-white matte glaze, perfectly suited for dried floral arrangements."
    },
    {
        id: 10,
        title: "Warm Amber Scented Candle",
        price: 24.99,
        category: "home-decor",
        rating: 4.9,
        ratingCount: 95,
        image: "images/decor.jpg",
        description: "Hand-poured soy wax candle infused with notes of warm amber, vanilla, and cedarwood in a reusable glass jar."
    },
    {
        id: 11,
        title: "Minimalist Lounge Cushion",
        price: 39.99,
        category: "home-decor",
        rating: 4.4,
        ratingCount: 28,
        image: "images/decor.jpg",
        description: "Textured linen cover with soft plush feather-free fill, adding modern comfort and clean lines to any chair."
    },
    {
        id: 12,
        title: "Apex Carbon Running Shoes",
        price: 119.99,
        category: "sports",
        rating: 4.7,
        ratingCount: 61,
        image: "images/sports.jpg",
        description: "Lightweight engineered mesh upper, carbon-fiber plate midsole, and high-traction rubber outsole designed for marathon speed."
    },
    {
        id: 13,
        title: "Hydrate Pro Matte Bottle",
        price: 29.99,
        category: "sports",
        rating: 4.6,
        ratingCount: 154,
        image: "images/sports.jpg",
        description: "Vacuum-insulated double-wall stainless steel bottle that keeps your water cold for 24 hours or hot for 12 hours."
    },
    {
        id: 14,
        title: "FitBand Activity Tracker",
        price: 49.99,
        category: "sports",
        rating: 4.1,
        ratingCount: 88,
        image: "images/sports.jpg",
        description: "Ultralight fitness band featuring steps counter, sleep tracking, calorie burn, and a vivid AMOLED touch display."
    }
];

// Export product data globally
window.shopProducts = products;
