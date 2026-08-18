const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// ─── Allowed Icons ──────────────────────────────────────────────────────────

const ALLOWED_PROJECT_ICONS = [
  "fa-solid fa-laptop-code",
  "fa-solid fa-globe",
  "fa-solid fa-mobile-screen",
  "fa-solid fa-database",
  "fa-solid fa-chart-column",
  "fa-solid fa-brain",
  "fa-solid fa-robot",
  "fa-solid fa-code",
  "fa-solid fa-server",
  "fa-solid fa-cloud",
  "fa-solid fa-gamepad",
  "fa-solid fa-cart-shopping",
  "fa-solid fa-palette",
  "fa-solid fa-lock",
  "fa-solid fa-chart-line",
  "fa-solid fa-microchip",
  "fa-solid fa-terminal",
];

// ─── Mongoose Schema & Model ────────────────────────────────────────────────

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
    },
    icon: {
      type: String,
      required: [true, "Project icon is required"],
      enum: {
        values: ALLOWED_PROJECT_ICONS,
        message:
          "Icon '{VALUE}' is not in the predefined list of allowed project icons",
      },
      default: "fa-solid fa-laptop-code",
    },
    category: {
      type: String,
      enum: ["fullstack", "ai", "frontend", "backend", "mobile"],
      default: "fullstack",
    },
    categoryName: {
      type: String,
      default: "Full-Stack",
    },
    technologies: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      default: "#",
    },
    githubUrl: {
      type: String,
      default: "#",
    },
    imageUrl: {
      type: String,
      default: "",
    },
    featured: {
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

const Project = mongoose.model("Project", projectSchema);

// ─── Route Handlers ─────────────────────────────────────────────────────────

// @desc    Get all projects
// @route   GET /api/projects
router.get("/", async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
});

// @desc    Get single project
// @route   GET /api/projects/:id
router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid project ID format" });
    }
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// @desc    Create a project
// @route   POST /api/projects
router.post("/", async (req, res, next) => {
  try {
    const { title, description, icon } = req.body;

    if (!title || !title.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Project title is required." });
    }
    if (!description || !description.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Project description is required." });
    }
    if (icon && !ALLOWED_PROJECT_ICONS.includes(icon)) {
      return res.status(400).json({
        success: false,
        message: `Invalid icon '${icon}'. Please select from the predefined icon list.`,
      });
    }

    const count = await Project.countDocuments();
    const project = await Project.create({
      ...req.body,
      order: req.body.order !== undefined ? req.body.order : count,
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// @desc    Reorder projects
// @route   PUT /api/projects/reorder
router.put("/reorder", async (req, res, next) => {
  try {
    const { items } = req.body; // array of { id, order }
    if (!Array.isArray(items)) {
      return res
        .status(400)
        .json({ success: false, message: "Items array required" });
    }

    for (const item of items) {
      if (mongoose.Types.ObjectId.isValid(item.id)) {
        await Project.findByIdAndUpdate(item.id, { order: item.order });
      }
    }

    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
});

// @desc    Update a project
// @route   PUT /api/projects/:id
router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid project ID format" });
    }

    if (req.body.icon && !ALLOWED_PROJECT_ICONS.includes(req.body.icon)) {
      return res.status(400).json({
        success: false,
        message: `Invalid icon '${req.body.icon}'. Please select from the predefined icon list.`,
      });
    }

    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid project ID format" });
    }

    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
