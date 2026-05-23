const mongoose = require("mongoose");
const connectDB = require("../../shared/db")(mongoose);
const MenuItem = require("./models/MenuItem");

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
    description: "Fresh mozzarella, basil, and tomato sauce",
    price: 200,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=600",
  },
  {
    name: "Garden Salad",
    description: "Mixed greens with olive oil dressing",
    price: 100,
    category: "salads",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
  },
  {
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce and grilled chicken",
    price: 220,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600",
  },
  {
    name: "Cheese Fries",
    description: "Crispy fries with melted cheddar",
    price: 80,
    category: "sides",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390831d?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Fresh Lemonade",
    description: "House-made lemonade with mint",
    price: 45,
    category: "drinks",
    image:
      "https://images.unsplash.com/photo-1621263766068-324a049356e3?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Chocolate Brownie",
    description: "Warm brownie with ice cream",
    price: 90,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1607920591418-3a7a46875439?w=600&auto=format&fit=crop&q=80",
  },
  {
    name: "Double Smash Burger",
    description: "Two patties, cheddar, and caramelized onions",
    price: 185,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600",
  },
];

async function seedMenuIfEmpty() {
  const maxAttempts = 5;
  const delayMs = 2000;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const count = await MenuItem.countDocuments();
      if (count > 0) {
        console.log(`[menu-service] Menu already has ${count} items`);
        return count;
      }
      await MenuItem.insertMany(items);
      console.log(`[menu-service] Seeded ${items.length} menu items`);
      return items.length;
    } catch (err) {
      console.warn(`[menu-service] Seed attempt ${attempt}/${maxAttempts}: ${err.message}`);
      if (attempt === maxAttempts) throw err;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

const MENU_IMAGE_UPDATES = {
  "Cheese Fries":
    "https://images.unsplash.com/photo-1576107232684-1279f390831d?w=600&auto=format&fit=crop&q=80",
  "Fresh Lemonade":
    "https://images.unsplash.com/photo-1621263766068-324a049356e3?w=600&auto=format&fit=crop&q=80",
  "Chocolate Brownie":
    "https://images.unsplash.com/photo-1607920591418-3a7a46875439?w=600&auto=format&fit=crop&q=80",
};

async function syncMenuImages() {
  let updated = 0;
  for (const [name, image] of Object.entries(MENU_IMAGE_UPDATES)) {
    const result = await MenuItem.updateOne({ name }, { $set: { image } });
    if (result.modifiedCount > 0) updated += 1;
  }
  if (updated > 0) {
    console.log(`[menu-service] Updated cover photos for ${updated} menu items`);
  }
  return updated;
}

module.exports = { seedMenuIfEmpty, syncMenuImages, items };

if (require.main === module) {
  require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });
  (async () => {
    await connectDB(process.env.MONGODB_URI, "seed");
    await seedMenuIfEmpty();
    await syncMenuImages();
    process.exit(0);
  })().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
