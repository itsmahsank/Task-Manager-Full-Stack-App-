const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/task.route");
const userRoutes = require("./routes/user.route");

const app = express();
app.use(express.urlencoded({ extended: true }));


const allowedOrigins = [
  "http://localhost:4200", // Angular dev
  "http://localhost:3000", // React dev
  process.env.CORS_ORIGIN   // Production frontend
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); 
      if (!allowedOrigins.includes(origin)) {
        const msg = `The CORS policy does not allow access from this origin: ${origin}`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

// JSON parsing
app.use((req, res, next) => {
  if (["POST", "PUT", "PATCH"].includes(req.method)) {
    express.json()(req, res, next);
  } else {
    next();
  }
});


app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
  res.send("Task Manager API is running");
});


module.exports = app;
