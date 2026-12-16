
import dns from "node:dns";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

const products = [
    {
  name: "iPhone 16",
  category: "Electronics",
  price: 250000,
  description: "Apple iPhone 16 with an advanced camera system, powerful performance and modern design.",
  image: "https://images.unsplash.com/photo-1758186473516-c78525d63ceb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  stock: 7,
},
  {
    name: "Wireless Headphones",
    category: "Electronics",
    price: 49.99,
    description: "High-quality wireless headphones with clear sound and comfortable ear cushions.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    stock: 15,
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: 79.99,
    description: "Modern smartwatch with fitness tracking and smart notifications.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    stock: 12,
  },
  {
    name: "Casual Shoes",
    category: "Fashion",
    price: 59.99,
    description: "Stylish and comfortable casual shoes for everyday use.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    stock: 10,
  },
  {
    name: "Travel Backpack",
    category: "Accessories",
    price: 39.99,
    description: "Spacious backpack suitable for travel, college and daily use.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    stock: 20,
  },
  {
    name: "Digital Camera",
    category: "Electronics",
    price: 299.99,
    description: "Capture high-quality photos with this compact digital camera.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    stock: 8,
  },
  {
    name: "Laptop",
    category: "Electronics",
    price: 899.99,
    description: "Powerful laptop for productivity, entertainment and everyday work.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    stock: 7,
  },
  {
    name: "Sunglasses",
    category: "Fashion",
    price: 29.99,
    description: "Trendy sunglasses designed for everyday style and outdoor use.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    stock: 18,
  },
  {
    name: "Men's Wrist Watch",
    category: "Fashion",
    price: 89.99,
    description: "Elegant wrist watch with a classic design.",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600",
    stock: 9,
  },
  {
    name: "Office Chair",
    category: "Home & Furniture",
    price: 149.99,
    description: "Comfortable office chair for work and study.",
    image: "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    stock: 6,
  },
  {
    name: "Coffee Maker",
    category: "Home & Kitchen",
    price: 69.99,
    description: "Easy-to-use coffee maker for your daily coffee routine.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    stock: 11,
  },
  {
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 44.99,
    description: "Portable Bluetooth speaker with powerful sound.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    stock: 14,
  },
  {
    name: "Running Shoes",
    category: "Fashion",
    price: 74.99,
    description: "Lightweight running shoes designed for comfort and daily exercise.",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
    stock: 13,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: { name: product.name },
        update: { $set: product },
        upsert: true,
      },
    }));

    await Product.bulkWrite(operations);

    console.log("Successfully added/updated all 12 products!");

    const allProducts = await Product.find();
    console.log("Total products in database:", allProducts.length);
  } catch (error) {
    console.error("Seeding Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
