const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/", (req, res) => {
  try {
    const tutorsPath = path.join(__dirname, "../data/tutors.json");
    const tutorsData = fs.readFileSync(tutorsPath, "utf8");
    const tutors = JSON.parse(tutorsData);

    res.json(tutors);
  } catch (error) {
    console.error("Error reading tutors data:", error);
    res.status(500).json({ message: "Error loading tutors data" });
  }
});

router.get("/:name", (req, res) => {
  try {
    const tutorsPath = path.join(__dirname, "../data/tutors.json");
    const tutorsData = fs.readFileSync(tutorsPath, "utf8");
    const tutors = JSON.parse(tutorsData);

    const tutor = tutors.find(
      (t) =>
        t.name.toLowerCase().replace(/\s+/g, "-") ===
        req.params.name.toLowerCase()
    );

    if (!tutor) {
      return res.status(404).json({ message: "Tutor not found" });
    }

    res.json(tutor);
  } catch (error) {
    console.error("Error reading tutor data:", error);
    res.status(500).json({ message: "Error loading tutor data" });
  }
});

module.exports = router;
