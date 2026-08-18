const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

// ─── Mongoose Schema & Model ────────────────────────────────────────────────

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Sender name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Sender email is required"],
      trim: true,
      lowercase: true,
    },
    subject: {
      type: String,
      default: "Portfolio Inquiry",
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Message body is required"],
      trim: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);

// ─── Route Handlers ─────────────────────────────────────────────────────────

// @desc    Submit a contact form message
// @route   POST /api/contact
router.post("/", async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !name.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Your name is required." });
    }
    if (!email || !email.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Your email is required." });
    }
    if (!message || !message.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Message body is required." });
    }

    const newMessage = await Contact.create(req.body);
    res.status(201).json({
      success: true,
      message: "Message sent successfully!",
      data: newMessage,
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get all contact messages
// @route   GET /api/contact
router.get("/", async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
});

// @desc    Toggle read status of a message
// @route   PUT /api/contact/:id/read
router.put("/:id/read", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid message ID format" });
    }

    const msg = await Contact.findById(req.params.id);
    if (!msg) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    msg.read = !msg.read;
    await msg.save();

    res.status(200).json({ success: true, data: msg });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete a message
// @route   DELETE /api/contact/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid message ID format" });
    }

    const msg = await Contact.findByIdAndDelete(req.params.id);
    if (!msg) {
      return res
        .status(404)
        .json({ success: false, message: "Message not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Message deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
