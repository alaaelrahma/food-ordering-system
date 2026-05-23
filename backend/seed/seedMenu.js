require("dotenv").config();
const mongoose = require("mongoose");
const MenuItem = require("../models/MenuItem");

const items = [
  {
    name: "Classic Burger",
    description: "Juicy beef patty with lettuce, tomato, and special sauce",
    price: 150,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    name: "Margherita Pizza",
    description: "Fresh mozzarella, basil, and tomato sauce on thin crust",
    price: 200,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=600",
  },
  {
    name: "Garden Salad",
    description: "Mixed greens with olive oil dressing and croutons",
    price: 100,
    category: "salads",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
  },
  {
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce, grilled chicken, and red onions",
    price: 220,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
  },
  {
    name: "Cheese Fries",
    description: "Crispy fries topped with melted cheddar",
    price: 80,
    category: "sides",
    image: "https://images.unsplash.com/photo-1573080496219-b080abffe9c0?w=600",
  },
  {
    name: "Fresh Lemonade",
    description: "House-made lemonade with mint",
    price: 45,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1523677011781-c91d283bbe2e?w=600",
  },
  {
    name: "Chocolate Brownie",
    description: "Warm brownie served with vanilla ice cream",
    price: 90,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e304d38?w=600",
  },
  {
    name: "Double Smash Burger",
    description: "Two patties, cheddar, pickles, and caramelized onions",
    price: 185,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/food-ordering";
  await mongoose.connect(uri);
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(items);
  console.log(`Seeded ${items.length} menu items`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
