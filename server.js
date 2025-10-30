//backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import postRoutes from "./routes/posts.routes.js";
import UserRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
//app.use(express.static("uploads"))
app.use('/uploads', express.static('uploads'));
app.use(postRoutes);
app.use(UserRoutes);



const start = async () => {
    const connectDB = await mongoose.connect("mongodb+srv://prachishardul58_db_user:skXAQgVeI5HPtlLV@hireloop.4ijwxa5.mongodb.net/?retryWrites=true&w=majority&appName=Hireloop")
 
    app.listen(9090, () => {
        console.log("server is running on port 9090")
    })
}
start();