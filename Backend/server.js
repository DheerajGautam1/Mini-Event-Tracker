import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";

dotenv.config();
const PORT = process.env.PORT;
const app = express();
app.use(cors({
    origin: [process.env.PORTFOLIO_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}))

app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/event", eventRoutes);

//Connect to Database
connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
