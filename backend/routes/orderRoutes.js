const express = require("express");
const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");
const auth = require("../middleware/auth");
const optionalAuth = require("../middleware/optionalAuth");

const router = express.Router();

router.post("/", optionalAuth, async (req, res) => {
  try {
    const { customerName, customerEmail, items, deliveryAddress, notes } = req.body;

    if (!customerName || !customerEmail || !items?.length) {
      return res.status(400).json({ message: "Customer info and items are required" });
    }

    const orderItems = [];
    let total = 0;

    for (const line of items) {
      const menuItem = await MenuItem.findById(line.menuItemId);
      if (!menuItem || !menuItem.available) {
        return res.status(400).json({ message: `Item not available: ${line.menuItemId}` });
      }
      const qty = Math.max(1, Number(line.quantity) || 1);
      const lineTotal = menuItem.price * qty;
      total += lineTotal;
      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: qty,
      });
    }

    const order = await Order.create({
      user: req.user?._id,
      customerName,
      customerEmail,
      items: orderItems,
      total,
      deliveryAddress: deliveryAddress || "",
      notes: notes || "",
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/my", auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/email/:email", async (req, res) => {
  try {
    const orders = await Order.find({
      customerEmail: req.params.email.toLowerCase(),
    }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
