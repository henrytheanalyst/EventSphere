import express from "express";
import cors from "cors";
import morgan from "morgan";
import pool from "./db.js";
import dotenv from 'dotenv';
dotenv.config();


import AuthRoutes from './Routes/authRoutes.js';
import EventRoutes from './Routes/eventRoutes.js'


const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(morgan("dev"));
app.use(cors());

app.get('/test',async(req,res)=>{
    try {
        const result=await pool.query(`SELECT NOW()`);
        return res.status(200).json({
            message:"Connection established",
            time:result.rows[0].now
        })
    } catch (error) {
        console.error(error);
       return res.status(500).json({
        message:"Connection failed in"
       })
        
    }
})

app.use('/eventsphere/api',AuthRoutes);
app.use('/eventsphere/api',EventRoutes)

const port=Number(process.env.PORT || 3000);
app.listen(port,()=>{
    console.log(`Server live and running on port ${port}`);
    
})