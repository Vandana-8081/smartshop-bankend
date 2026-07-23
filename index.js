import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";

import connectDB from "./db/db.js";

import adminRouter from "./routes/admin.routes.js";
import router from "./routes/user.routes.js";
import orderRoute from "./routes/order.routes.js";
import productRoute from "./routes/productdetail.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://smartshop-frontend-three.vercel.app/",
    ],
    credentials: true,
  })
);

connectDB();

app.use("/admin", adminRouter);
app.use("/api", router);
app.use("/user", orderRoute);
app.use("/detail", productRoute);

app.get("/", (req, res) => {
  res.json({
    message: "Backend API is running",
  });
});

// IMPORTANT: Don't use app.listen() on Vercel
export default app;