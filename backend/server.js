import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";

import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
connectDB();

const app = express();
app.set("trust proxy", 1);

/* ✅ Middlewares */
app.use(cors());
app.use(express.json());

/* ✅ Health Check */
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CRM Backend API is running 🚀"
  });
});

/* ✅ Routes */
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/cases", caseRoutes);

/* ❌ 404 Handler */
app.use(notFound);

/* ✅ Global Error Handler */
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
