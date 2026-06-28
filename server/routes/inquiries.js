const router = require("express").Router();
const Inquiry = require("../models/Inquiry");
const auth = require("../middleware/auth");

// POST inquiry (public - from contact form)
router.post("/", async (req, res) => {
  try {
    const { name, company, phone, email, product, quantity, message } = req.body;
    if (!name || !phone || !email) {
      return res.status(400).json({ message: "Name, phone and email are required" });
    }
    const inquiry = await Inquiry.create({ name, company, phone, email, product, quantity, message });
    res.status(201).json(inquiry);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// GET all inquiries (admin only)
router.get("/", auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// DELETE inquiry (admin only)
router.delete("/:id", auth, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch { res.status(500).json({ message: "Server error" }); }
});

module.exports = router;
