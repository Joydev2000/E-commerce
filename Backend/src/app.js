import express from "express";
import cors from "cors";
import cookieParsar from "cookie-parser";
import dotenv from "dotenv";
import { errorHandler } from "./middlewares/error.middleware.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));

app.use(express.static("public"));

app.use(cookieParsar());

// error handling middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});


// Home route
app.get("/", (req, res) => {
  res.send("Welcome Joydev Backend API_1.0!");
});


// routes import
import AuthRoute from "../src/routes/AuthRoute.js";

app.use("/api/v1/auth", AuthRoute);

// routes declartion

app.use(errorHandler);
export { app };
