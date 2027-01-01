import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import transportRoutes from "./routes/transportRoutes.js";
dotenv.config();const app=express();app.use(helmet());app.use(cors({origin:process.env.CLIENT_ORIGIN?.split(",")||"http://localhost:5173"}));app.use(express.json({limit:"100kb"}));app.use(rateLimit({windowMs:15*60*1000,limit:150,standardHeaders:"draft-7",legacyHeaders:false}));app.get("/api/health",(_req,res)=>res.json({status:"ok",service:"MatatuPulse API"}));app.use("/api/auth",authRoutes);app.use("/api/transport",transportRoutes);app.use((err,_req,res,_next)=>{console.error(err);res.status(500).json({message:"Unexpected server error."});});app.listen(process.env.PORT||5001,()=>console.log(`MatatuPulse API listening on ${process.env.PORT||5001}`));
