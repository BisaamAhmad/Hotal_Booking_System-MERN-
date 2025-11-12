import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebhooks from "./controllers/clerkWebhooks.js";
import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import connectCloudinary from "./configs/cloudinary.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

connectDB();
connectCloudinary();
const app = express();
app.use(cors()); // Used for Resource Sharing to FE-BE

// MiddleWare
app.use(express.json());
app.use(clerkMiddleware());

// Api to listen clerkWEbhook

app.use("/api/clerk" , clerkWebhooks);

app.get("/", (req, res) => {
  res.send("API is working");
});

app.use('/api/user' , userRouter)
app.use('/api/hotels' , hotelRouter)
app.use('/api/rooms', roomRouter)
app.use('/api/bookings', bookingRouter)





const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
