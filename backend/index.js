const { verifyEmailConnection } = require("./utils/mailer");
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const UserRouter = require("./routers/userRouter");
const GeminiRouter = require("./routers/geminiRouter");
const PasswordResetRouter = require("./routers/passwordResetRouter");

require("./connection");

const app = express();
const port = Number(process.env.PORT || 5000);

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
  })
);

app.use(express.json());

// Routes
app.use("/user", UserRouter);
app.use("/gemini", GeminiRouter);
app.use("/auth", PasswordResetRouter);

// Home route
app.get("/", (req, res) => {
  res.send("Response from the server");
});

// Start server
app.listen(port, async () => {
  console.log(`Server started on port ${port}`);

  await verifyEmailConnection();
});
