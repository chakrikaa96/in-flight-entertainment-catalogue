const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

router.get("/", async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

router.get("/category/:category", async (req, res, next) => {
  try {
    const items = await Item.find({ category: req.params.category }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
