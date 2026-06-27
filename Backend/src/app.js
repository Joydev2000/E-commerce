import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import express from "express";
import cors from "cors";
import cookieParsar from "cookie-parser";
import { errorHandler } from "./middlewares/error.middleware.js";

// routes import
import AuthRoute from "./routes/AuthRoute.js";
import ProductRoute from "./routes/ProductRoute.js";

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

// Home route
app.get("/", (req, res) => {
  res.send("Welcome Joydev Backend API_1.0!");
});

// API routes
app.use("/api/v1/auth", AuthRoute);
app.use("/api/v1/products", ProductRoute);

// Global error handler — MUST be last
app.use(errorHandler);

export { app };
