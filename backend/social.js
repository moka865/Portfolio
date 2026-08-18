const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// ─── Mongoose Schema & Model ────────────────────────────────────────────────

const socialSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      required: [true, "Platform is required"],
      trim: true,
    },
    label: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      required: [true, "Profile URL is required"],
      trim: true,
    },
    icon: {
      type: String,
      default: "fas fa-link",
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Social = mongoose.model("Social", socialSchema);

// ─── Seed Defaults if Empty ─────────────────────────────────────────────────

async function ensureDefaultSocials() {
  const count = await Social.countDocuments();
  if (count === 0) {
    await Social.insertMany([
      {
        platform: "github",
        label: "GitHub",
        url: "https://github.com/yourusername",
        icon: "fab fa-github",
        enabled: true,
        order: 0,
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://linkedin.com/in/yourusername",
        icon: "fab fa-linkedin-in",
        enabled: true,
        order: 1,
      },
      {
        platform: "email",
        label: "Email",
        url: "mailto:ahmed.ashraf@email.com",
        icon: "fas fa-envelope",
        enabled: true,
        order: 2,
      },
    ]);
  }
}

// ─── Route Handlers ─────────────────────────────────────────────────────────

// @desc    Get all social profiles
// @route   GET /api/socials
router.get("/", async (req, res, next) => {
  try {
    await ensureDefaultSocials();
    const socials = await Social.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json({ success: true, data: socials });
  } catch (error) {
    next(error);
  }
});

// @desc    Create a social profile
// @route   POST /api/socials
router.post("/", async (req, res, next) => {
  try {
    const { platform, url } = req.body;

    if (!platform || !platform.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Platform is required." });
    }
    if (!url || !url.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Profile URL is required." });
    }

    const count = await Social.countDocuments();
    const social = await Social.create({
      ...req.body,
      order: req.body.order !== undefined ? req.body.order : count,
    });

    res.status(201).json({ success: true, data: social });
  } catch (error) {
    next(error);
  }
});

// @desc    Reorder social profiles
// @route   PUT /api/socials/reorder
router.put("/reorder", async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res
        .status(400)
        .json({ success: false, message: "Items array required" });
    }

    for (const item of items) {
      if (mongoose.Types.ObjectId.isValid(item.id)) {
        await Social.findByIdAndUpdate(item.id, { order: item.order });
      }
    }

    const socials = await Social.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json({ success: true, data: socials });
  } catch (error) {
    next(error);
  }
});

// @desc    Update a social profile
// @route   PUT /api/socials/:id
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid social ID format" });
    }

    const social = await Social.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!social) {
      return res
        .status(404)
        .json({ success: false, message: "Social link not found" });
    }

    res.status(200).json({ success: true, data: social });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete a social profile
// @route   DELETE /api/socials/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid social ID format" });
    }

    const social = await Social.findByIdAndDelete(req.params.id);
    if (!social) {
      return res
        .status(404)
        .json({ success: false, message: "Social link not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Social link deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
