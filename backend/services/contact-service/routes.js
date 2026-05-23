const express = require("express");
const Contact = require("./models/Contact");
const asyncHandler = require("../../shared/asyncHandler");

const router = express.Router();

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Message sent successfully", id: contact._id });
  })
);

module.exports = router;
