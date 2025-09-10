const path = require("path");
const dotenv = require("dotenv");

// Load env from src/.env before anything else
dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = require("./db");
const app = require("./app");

// Connect to DB & start server
connectDB()
  .then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Error starting server:", error.message);
  });
