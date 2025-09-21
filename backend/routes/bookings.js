const express = require("express");
const Booking = require("../models/Booking");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { tutor, subject, preferredDate, preferredTime, notes } = req.body;

    if (!tutor || !subject || !preferredDate || !preferredTime) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    const bookingDate = new Date(preferredDate);
    if (bookingDate < new Date()) {
      return res
        .status(400)
        .json({ message: "Booking date must be in the future" });
    }

    const booking = new Booking({
      student: req.user._id,
      tutor,
      subject,
      preferredDate: bookingDate,
      preferredTime,
      notes: notes || "",
    });

    await booking.save();

    res.status(201).json({
      message: "Booking created successfully",
      booking: {
        id: booking._id,
        tutor: booking.tutor,
        subject: booking.subject,
        preferredDate: booking.preferredDate,
        preferredTime: booking.preferredTime,
        status: booking.status,
        notes: booking.notes,
      },
    });
  } catch (error) {
    console.error("Booking creation error:", error);
    res.status(500).json({ message: "Server error during booking creation" });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ student: req.user._id })
      .sort({ preferredDate: 1 })
      .select("-__v");

    res.json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ message: "Server error while fetching bookings" });
  }
});

router.get("/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      student: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    console.error("Error fetching booking:", error);
    res.status(500).json({ message: "Server error while fetching booking" });
  }
});

router.patch("/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;

    if (
      !status ||
      !["pending", "confirmed", "cancelled", "completed"].includes(status)
    ) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, student: req.user._id },
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({
      message: "Booking updated successfully",
      booking,
    });
  } catch (error) {
    console.error("Error updating booking:", error);
    res.status(500).json({ message: "Server error while updating booking" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({
      _id: req.params.id,
      student: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error("Error deleting booking:", error);
    res.status(500).json({ message: "Server error while deleting booking" });
  }
});

module.exports = router;
