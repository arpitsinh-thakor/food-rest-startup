import img from "../assests/product_img1.jpg";
import img1 from "../assests/carousel_images/new0.jpg";
import img2 from "../assests/carousel_images/new1.jpg";
import img3 from "../assests/carousel_images/new2.jpg";
import img4 from "../assests/carousel_images/new3.jpg";
import img5 from "../assests/carousel_images/new4.jpg";
import img6 from "../assests/carousel_images/new5.jpg";
import img7 from "../assests/carousel_images/new6.jpg";
import img8 from "../assests/carousel_images/new7.jpg";
import img9 from "../assests/carousel_images/new8.jpg";

import product_img1 from "../assests/product_img1.jpg";
import product_img2 from "../assests/product_img2.png";
import product_img3 from "../assests/product_img3.png";
import product_img4 from "../assests/product_img4.png";
import product_img5 from "../assests/product_img5.png";
import product_img6 from "../assests/product_img6.png";
import product_img7 from "../assests/product_img7.png";

import customer from '../assests/core_values_images/customer.png'
import quality from '../assests/core_values_images/quality.png'
import reliability from '../assests/core_values_images/reliability.png'
import transperancy from '../assests/core_values_images/transparency.png'
import innovation from '../assests/core_values_images/innovation.png'
import sustainability from '../assests/core_values_images/sustainability.png'
import community from '../assests/core_values_images/community.png'
import hygiene from '../assests/core_values_images/hygiene.png'
import diversity from '../assests/core_values_images/diversity.png'
import speed from '../assests/core_values_images/speed.png'
import { NextResponse } from "next/server";


export const feedData = [
  {
    id: 1,
    productName: "Belgian Dark Chocolate Truffles",
    productImages: [product_img1, product_img2, product_img3],
    price: "18.99",
    description: "Handcrafted dark chocolate truffles made with 70% Belgian cocoa. Rich and creamy texture with a hint of espresso.",
    category: "Snacks",
    quantity: 60,
    weight: 200,
    selfLife: 90,
    discountPercent: 10,
    isNew: true,
  },
  {
    id: 2,
    productName: "Kashmiri Saffron Milk Drink",
    productImages: [product_img4, product_img5, product_img6, product_img1],
    price: "5.49",
    description: "Traditional Indian spiced milk infused with premium Kashmiri saffron strands. Served chilled for a refreshing taste.",
    category: "Beverages",
    quantity: 10,
    weight: 250,
    selfLife: 15,
    discountPercent: 20,
  },
  {
    id: 3,
    productName: "French Brie Cheese",
    productImages: [product_img2, product_img5, product_img7],
    price: "12.50",
    description: "Soft-ripened French cheese with a creamy interior and white bloomy rind. Perfect for wine pairings and cheese boards.",
    category: "Dairy",
    quantity: 8,
    weight: 300,
    selfLife: 21,
    isNew: true,
  },
  {
    id: 4,
    productName: "Alphonso Mangoes (Ratnagiri)",
    productImages: [product_img3, product_img6, product_img7, product_img1],
    price: "25.00",
    description: "Juicy and aromatic Alphonso mangoes from Ratnagiri, India. Known for their golden hue and intense sweetness.",
    category: "Fruits",
    quantity: 20,
    weight: 1000,
    selfLife: 7,
    discountPercent: 25,
  },
  {
    id: 5,
    productName: "Organic Broccoli Crowns",
    productImages: [product_img2, product_img3, product_img5],
    price: "3.99",
    description: "Fresh organic broccoli, harvested at peak ripeness. Packed with fiber, vitamins, and antioxidants.",
    category: "Vegetables",
    quantity: 150,
    weight: 350,
    selfLife: 10,
    isNew: true,
  },
  {
    id: 6,
    productName: "Quinoa (Peruvian White)",
    productImages: [product_img1, product_img4, product_img6],
    price: "9.25",
    description: "Naturally gluten-free Peruvian white quinoa. High in protein and ideal for salads, bowls, or stir-fries.",
    category: "Grains",
    quantity: 200,
    weight: 500,
    selfLife: 180,
    isNew: true,
    discountPercent: 50,
  },
  {
    id: 7,
    productName: "Australian Grass-Fed Lamb Chops",
    productImages: [product_img2, product_img5, product_img7, product_img3],
    price: "32.00",
    description: "Premium lamb chops from grass-fed Australian sheep. Tender, juicy, and perfect for grilling or roasting.",
    category: "Meat",
    quantity: 40,
    weight: 600,
    selfLife: 5,
  },
  {
    id: 8,
    productName: "Norwegian Salmon Fillet",
    productImages: [product_img3, product_img6, product_img1],
    price: "28.75",
    description: "Fresh Atlantic salmon fillet sourced from sustainable farms in Norway. Rich in omega-3s and flavor.",
    category: "Seafood",
    quantity: 50,
    weight: 500,
    selfLife: 4,
  },
  {
    id: 9,
    productName: "Greek Yogurt (Strained, Plain)",
    productImages: [product_img4, product_img7, product_img2],
    price: "4.50",
    description: "Creamy and protein-rich strained Greek yogurt. No added sugar, ideal for breakfast or smoothies.",
    category: "Dairy",
    quantity: 90,
    weight: 150,
    selfLife: 12,
    isNew: true,
  },
  {
    id: 10,
    productName: "Thai Jasmine Rice",
    productImages: [product_img1, product_img5, product_img6, product_img3],
    price: "6.99",
    description: "Fragrant long-grain white rice from Thailand. Soft and fluffy texture, perfect for curries and stir-fries.",
    category: "Grains",
    quantity: 300,
    weight: 1000,
    selfLife: 365,
    discountPercent: 15,
  },
  {
    id: 11,
    productName: "Italian Balsamic Vinegar",
    productImages: [product_img2, product_img4, product_img6],
    price: "8.99",
    description: "Aged balsamic vinegar from Modena, Italy. Rich, sweet flavor perfect for salads, marinades, and glazes.",
    category: "Condiments",
    quantity: 120,
    weight: 250,
    selfLife: 730,
    isNew: true,
  },
  {
    id: 12,
    productName: "Spanish Chorizo Sausage",
    productImages: [product_img3, product_img7, product_img5],
    price: "10.50",
    description: "Spicy and smoky Spanish chorizo sausage made with premium pork. Ideal for tapas or as a pizza topping.",
    category: "Meat",
    quantity: 70,
    weight: 200,
    selfLife: 30,
  },
  {
    id: 13,
    productName: "Belgian Dark Chocolate Bar",
    productImages: [product_img4, product_img1, product_img3],
    price: "4.99",
    description: "Rich and smooth dark chocolate bar made with 70% cocoa. Perfect for snacking or baking.",
    category: "Snacks",
    quantity: 150,
    weight: 100,
    selfLife: 180,
    isNew: true,
  },
  {
    id: 14,
    productName: "Organic Almond Butter",
    productImages: [product_img2, product_img6, product_img5],
    price: "7.50",
    description: "Creamy almond butter made from organic almonds. No added sugar or preservatives, perfect for spreads.",
    category: "Condiments",
    quantity: 80,
    weight: 250,
    selfLife: 365,
  },
];

export const carouselData = [
  {
    id: 1,
    image: img1,
    alt: "Food Collection Banner 1",
  },
  {
    id: 2,
    image: img6,
    alt: "Food Collection Banner 2",
  },
  {
    id: 3,
    image: img7,
    alt: "Food Collection Banner 3",
  },
  {
    id: 4,
    image: img8,
    alt: "Food Collection Banner 4",
  },
  {
    id: 5,
    image: img9,
    alt: "Food Collection Banner 5",
  },
];

export const ordersData = [
  {
    "id": "ORD1001",
    "date": "2025-06-28T10:30:00Z",
    "totalAmount": 1499,
    "items": [
      { "name": "Organic Honey", "price": 499, "quantity": 2 },
      { "name": "Turmeric Powder", "price": 501, "quantity": 1 }
    ]
  },
  {
    "id": "ORD1002",
    "date": "2025-06-25T17:45:00Z",
    "totalAmount": 899,
    "items": [
      { "name": "Masala Chai", "price": 299, "quantity": 3 }
    ]
  },
  {
    "id": "ORD1003",
    "date": "2025-06-20T14:15:00Z",
    "totalAmount": 1325,
    "items": [
      { "name": "Shuddh Ghee", "price": 650, "quantity": 1 },
      { "name": "Whole Wheat Atta", "price": 675, "quantity": 1 }
    ]
  },
  {
    "id": "ORD1004",
    "date": "2025-06-18T09:20:00Z",
    "totalAmount": 1598,
    "items": [
      { "name": "Cold Pressed Coconut Oil", "price": 799, "quantity": 2 }
    ]
  },
  {
    "id": "ORD1005",
    "date": "2025-06-10T11:00:00Z",
    "totalAmount": 1020,
    "items": [
      { "name": "A2 Cow Milk", "price": 170, "quantity": 3 },
      { "name": "Jaggery Powder", "price": 255, "quantity": 1 },
      { "name": "Rock Salt", "price": 255, "quantity": 1 }
    ]
  }
]

export const coreValuesData = [
  {
    id: 1,
    title: "Customer First",
    image: customer, 
    description: "We prioritize customer satisfaction above all, ensuring timely delivery, fresh food, and seamless support."
  },
  {
    id: 2,
    title: "Freshness & Quality",
    image: quality,
    description: "We commit to delivering only the freshest ingredients and highest quality meals every time."
  },
  {
    id: 3,
    title: "Reliability",
    image: reliability,
    description: "We deliver on our promises—fast, accurate, and consistent service you can trust, every single time."
  },
  {
    id: 4,
    title: "Transparency",
    image: transperancy,
    description: "We believe in clear communication—no hidden fees, accurate tracking, and honest product descriptions."
  },
  {
    id: 5,
    title: "Innovation",
    image: innovation,
    description: "We continuously improve our technology and service to create a smarter, faster, and better food experience."
  },
  {
    id: 6,
    title: "Sustainability",
    image: sustainability,
    description: "We promote eco-friendly packaging, reduce food waste, and support local producers whenever possible."
  },
  {
    id: 7,
    title: "Community Focus",
    image: community,
    description: "We support local restaurants, empower delivery partners, and give back to the communities we serve."
  },
  {
    id: 8,
    title: "Safety & Hygiene",
    image: hygiene,
    description: "We uphold the highest standards of food safety and hygiene across all touchpoints—from kitchen to doorstep."
  },
  {
    id: 9,
    title: "Diversity & Inclusion",
    image: diversity,
    description: "We celebrate diverse tastes and cultures, ensuring our platform is welcoming for everyone—vendors, users, and partners alike."
  },
  {
    id: 10,
    title: "Speed & Convenience",
    image: speed,
    description: "We make it easy and fast to get the food you love—just a few clicks, and it's at your door."
  }
];

export const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
  'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu',
  'Lakshadweep'
];
