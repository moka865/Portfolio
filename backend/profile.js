const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// ─── Mongoose Schema & Model ────────────────────────────────────────────────

const aboutCardSchema = new mongoose.Schema({
  id: { type: Number },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  icon: { type: String, default: "fa-solid fa-laptop-code" },
});

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "Ahmed Ashraf",
      trim: true,
    },
    status: {
      type: String,
      default: "Available for New Projects",
    },
    statusBadge: {
      type: String,
      default: "Available for New Projects",
    },
    professionalTitles: {
      type: [String],
      default: [
        "Full-Stack Web Developer",
        "AI & Data Enthusiast",
        "UI/UX Passionate Developer",
      ],
    },
    shortSummary: {
      type: String,
      default:
        "Passionate developer bridging modern Full-Stack Web Engineering with Data Analysis & AI Insights to create seamless, high-performance digital experiences.",
      trim: true,
    },
    profileImage: {
      type: String,
      default: "assets/Me.png",
    },
    image: {
      type: String,
      default: "assets/Me.png",
    },
    aboutSubHeading: { type: String, default: "About Me" },
    aboutMainHeading: {
      type: String,
      default: "Driven by Curiosity & Precision",
    },
    aboutSectionIntro: {
      type: String,
      default:
        "Combining technical engineering with analytical thinking to solve real-world problems.",
    },
    aboutCards: {
      type: [aboutCardSchema],
      default: [
        {
          id: 1,
          title: "Full-Stack Web Dev",
          description:
            "Designing modern, responsive web interfaces and resilient backend systems using JavaScript, React, Node.js, and APIs.",
          icon: "fa-solid fa-laptop-code",
        },
        {
          id: 2,
          title: "Data Analysis",
          description:
            "Extracting actionable insights from data using Python, Pandas, and visualization frameworks to drive strategic decisions.",
          icon: "fa-solid fa-chart-line",
        },
        {
          id: 3,
          title: "AI Integration",
          description:
            "Leveraging machine learning algorithms and GPT model APIs to enhance modern web applications with intelligent features.",
          icon: "fa-solid fa-microchip",
        },
      ],
    },
    contactSubHeading: { type: String, default: "Reach Out" },
    contactMainHeading: { type: String, default: "Get In Touch" },
    contactSectionIntro: {
      type: String,
      default:
        "Have a project in mind or want to collaborate? Send a message below.",
    },
    contactInfoTitle: { type: String, default: "Let's Talk" },
    contactInfoDesc: {
      type: String,
      default:
        "I'm always open to discussing new opportunities, full-stack projects, or data engineering partnerships.",
    },
    contactEmail: { type: String, default: "ahmed.ashraf@email.com" },
    contactPhone: { type: String, default: "+20 123 456 7890" },
    contactLocation: { type: String, default: "Cairo, Egypt" },
  },
  { timestamps: true }
);

const Profile = mongoose.model("Profile", profileSchema);

// ─── Helper: Get or Create Default Profile ──────────────────────────────────

async function getOrCreateProfile() {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = await Profile.create({});
  }
  return profile;
}

// ─── Route Handlers ─────────────────────────────────────────────────────────

// @desc    Get profile data
// @route   GET /api/profile
router.get("/", async (req, res, next) => {
  try {
    const profile = await getOrCreateProfile();
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
});

// @desc    Update profile data
// @route   PUT /api/profile
router.put("/", async (req, res, next) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create(req.body);
    } else {
      profile = await Profile.findByIdAndUpdate(profile._id, req.body, {
        new: true,
        runValidators: true,
      });
    }
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
