const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// ─── Mongoose Schema & Model ────────────────────────────────────────────────

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Skill name is required"],
      trim: true,
    },
    subtitle: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["frontend", "backend", "database", "tools"],
      default: "frontend",
    },
    level: {
      type: Number,
      required: [true, "Proficiency level is required"],
      min: [0, "Proficiency level cannot be negative"],
      max: [100, "Proficiency level cannot exceed 100"],
      default: 80,
    },
    icon: {
      type: String,
      default: "fa-solid fa-code",
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Skill = mongoose.model("Skill", skillSchema);

// ─── Route Handlers ─────────────────────────────────────────────────────────

// @desc    Get all skills
// @route   GET /api/skills
router.get("/", async (req, res, next) => {
  try {
    const skills = await Skill.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json({ success: true, data: skills });
  } catch (error) {
    next(error);
  }
});

// @desc    Create a skill
// @route   POST /api/skills
router.post("/", async (req, res, next) => {
  try {
    const { name, level } = req.body;

    if (!name || !name.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Skill name is required." });
    }

    if (level !== undefined && (level < 0 || level > 100)) {
      return res.status(400).json({
        success: false,
        message: "Proficiency level must be between 0 and 100.",
      });
    }

    const count = await Skill.countDocuments();
    const skill = await Skill.create({
      ...req.body,
      order: req.body.order !== undefined ? req.body.order : count,
    });

    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    next(error);
  }
});

// @desc    Reorder skills
// @route   PUT /api/skills/reorder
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
        await Skill.findByIdAndUpdate(item.id, { order: item.order });
      }
    }

    const skills = await Skill.find().sort({ order: 1, createdAt: 1 });
    res.status(200).json({ success: true, data: skills });
  } catch (error) {
    next(error);
  }
});

// @desc    Update a skill
// @route   PUT /api/skills/:id
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid skill ID format" });
    }

    if (req.body.level !== undefined && (req.body.level < 0 || req.body.level > 100)) {
      return res.status(400).json({
        success: false,
        message: "Proficiency level must be between 0 and 100.",
      });
    }

    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found" });
    }

    res.status(200).json({ success: true, data: skill });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete a skill
// @route   DELETE /api/skills/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid skill ID format" });
    }

    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res
        .status(404)
        .json({ success: false, message: "Skill not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Skill deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
