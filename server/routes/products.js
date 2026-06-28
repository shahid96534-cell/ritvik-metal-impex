const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname.replace(/\s/g, "_")}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// GET all products (public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// GET single product (public)
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    // Parse specifications if stored as string
    if (product.specifications && typeof product.specifications === "string") {
      try { product.specifications = JSON.parse(product.specifications); } catch {}
    }
    res.json(product);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// POST create product (admin)
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, category, description, specifications } = req.body;
    let specs = {};
    if (specifications) {
      try { specs = JSON.parse(specifications); } catch { specs = {}; }
    }
    const product = await Product.create({
      name, category, description, specifications: specs,
      image: req.file ? req.file.filename : null,
    });
    res.status(201).json(product);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// PUT update product (admin)
router.put("/:id", auth, upload.single("image"), async (req, res) => {
  try {
    const { name, category, description, specifications } = req.body;
    let specs = {};
    if (specifications) {
      try { specs = JSON.parse(specifications); } catch { specs = {}; }
    }
    const update = { name, category, description, specifications: specs };
    if (req.file) update.image = req.file.filename;
    const product = await Product.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(product);
  } catch { res.status(500).json({ message: "Server error" }); }
});

// DELETE product (admin)
router.delete("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product?.image) {
      const imgPath = path.join(__dirname, "../uploads", product.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch { res.status(500).json({ message: "Server error" }); }
});

module.exports = router;
