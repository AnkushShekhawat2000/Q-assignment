export const products = [
  { id: 1, brand: "Urban Basics", title: "Classic Cotton Oversized T-Shirt", category: "Clothing", price: 599, mrp: 1199, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600", variants: ["S", "M", "L", "XL"], rating: 4.5 },
  { id: 2, brand: "Street Culture", title: "Premium White Sneakers", category: "Footwear", price: 1499, mrp: 2499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", variants: ["6", "7", "8", "9", "10"], rating: 4.7 },
  { id: 3, brand: "Minimal Studio", title: "Everyday Classic Watch", category: "Accessories", price: 999, mrp: 1999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", variants: ["Black", "Brown", "Silver"], rating: 4.5 },
  { id: 4, brand: "Daily Wear", title: "Relaxed Fit Denim Jeans", category: "Clothing", price: 1299, mrp: 2199, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600", variants: ["28", "30", "32", "34"], rating: 4.4 },
  { id: 5, brand: "Sole Society", title: "Classic Running Shoes", category: "Footwear", price: 1799, mrp: 2999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", variants: ["6", "7", "8", "9", "10"], rating: 4.6 },
  { id: 6, brand: "Luxe Edit", title: "Everyday Leather Handbag", category: "Accessories", price: 1899, mrp: 2999, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600", variants: ["Black", "Brown"], rating: 4.3 },
  { id: 7, brand: "Urban Basics", title: "Premium Casual Hoodie", category: "Clothing", price: 1199, mrp: 1999, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600", variants: ["S", "M", "L", "XL"], rating: 4.6 },
  { id: 8, brand: "Street Culture", title: "Retro Casual Sneakers", category: "Footwear", price: 1599, mrp: 2799, image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600", variants: ["6", "7", "8", "9", "10"], rating: 4.5 },
  { id: 9, brand: "Minimal Studio", title: "Premium Sunglasses", category: "Accessories", price: 799, mrp: 1499, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600", variants: ["Black", "Brown"], rating: 4.2 },
  { id: 10, brand: "Daily Wear", title: "Classic White Shirt", category: "Clothing", price: 899, mrp: 1599, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600", variants: ["S", "M", "L", "XL"], rating: 4.4 },
  { id: 11, brand: "Sole Society", title: "Comfort Everyday Slides", category: "Footwear", price: 699, mrp: 1299, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600", variants: ["6", "7", "8", "9", "10"], rating: 4.1 },
  { id: 12, brand: "Luxe Edit", title: "Minimal Everyday Backpack", category: "Accessories", price: 1399, mrp: 2299, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600", variants: ["Black", "Grey"], rating: 4.5 },
];

export const discountPercent = product =>
  Math.round(((product.mrp - product.price) / product.mrp) * 100);
