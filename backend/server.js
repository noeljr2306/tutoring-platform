const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const config = require("../config");

const authRoutes = require("./routes/auth");
const tutorRoutes = require("./routes/tutors");
const bookingRoutes = require("./routes/bookings");

const app = express();
const PORT = config.PORT;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));
app.use('/public', express.static(path.join(__dirname, "../public")));

mongoose
  .connect(config.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    console.log(
      "⚠️  Please check your MongoDB Atlas connection string and password"
    );
  });

app.use("/api/auth", authRoutes);
app.use("/api/tutors", tutorRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.get("/frontend/pages/:page", (req, res) => {
  const page = req.params.page;
  const validPages = [
    "home.html",
    "login.html",
    "register.html",
    "profile.html",
    "booking.html",
    "dashboard.html",
  ];

  if (validPages.includes(page)) {
    res.sendFile(path.join(__dirname, `../frontend/pages/${page}`));
  } else {
    res.status(404).send("Page not found");
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
