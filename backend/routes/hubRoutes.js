
const express = require("express");
const NodeCache = require("node-cache");

const Hub = require("../models/Hub");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

const router = express.Router();

// Cache with 60-second TTL
const cache = new NodeCache({ stdTTL: 60 });

const CACHE_KEY = "hubs:all";

// GET ALL HUBS WITH CACHING
router.get("/", async (req, res, next) => {
  try {
    const cachedHubs = cache.get(CACHE_KEY);

    if (cachedHubs !== undefined) {
      res.set("X-Cache", "HIT");

      return res.status(200).json({
        success: true,
        count: cachedHubs.length,
        hubs: cachedHubs
      });
    }

    const hubs = await Hub.find().sort({ city: 1 });

    cache.set(CACHE_KEY, hubs);

    res.set("X-Cache", "MISS");

    return res.status(200).json({
      success: true,
      count: hubs.length,
      hubs
    });

  } catch (error) {
    next(error);
  }
});

// UPDATE HUB INFORMATION (ADMIN ONLY)
router.patch("/:id", authGuard, authorize("admin"), async (req, res, next) => {
  try {
    const allowedFields = ["name", "city", "address", "phone", "isActive"];
    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update"
      });
    }

    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: "Hub not found"
      });
    }

    // Invalidate cache after successful update
    cache.del(CACHE_KEY);

    return res.status(200).json({
      success: true,
      message: "Hub updated successfully",
      hub
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
