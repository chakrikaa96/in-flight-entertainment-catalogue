const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET all
router.get("/", async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// ADD item
router.post("/", async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.json(item);
});

// GET by category
router.get("/category/:cat", async (req, res) => {
  const items = await Item.find({ category: req.params.cat });
  res.json(items);
});

module.exports = router;