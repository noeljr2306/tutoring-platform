module.exports = {
  MONGODB_URI:
    process.env.MONGODB_URI ||
    "mongodb+srv://eruotornoel23_db:BupgZVN1QXEu71X1@cluster0.hhuniv5.mongodb.net/tutoring-platform?retryWrites=true&w=majority&appName=Cluster0",

  JWT_SECRET:
    process.env.JWT_SECRET ||
    "your-super-secret-jwt-key-change-this-in-production",
  JWT_EXPIRES_IN: "7d",

  PORT: process.env.PORT || 3001,

  CORS_ORIGIN: process.env.CORS_ORIGIN || "*",

  BCRYPT_ROUNDS: 10,

  PASSWORD_MIN_LENGTH: 6,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 30,
};
