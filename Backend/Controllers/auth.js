import pool from "../db.js";
import bcrypt from 'bcrypt';


export const register=async (req,res) => {
    try {
        if(
        !req.body ||
        typeof req.body !=='object' ||
        Array.isArray(req.body)
    ){
        return res.status(400).json({
            message:"Invalid request body"
        })
    }
    const {full_name,email,password}=req.body;
    if(
        typeof full_name !=="string" ||
        typeof email !=="string" ||
        typeof password !== "string"
    ){
        return res.status(400).json({
            message:"Invalid data values passed"
        })
    }
    const trimName=full_name.trim();
    const trimEmail=email.toLowerCase().trim();

    if(!trimName || !trimEmail || !password.trim()){
        return res.status(400).json({
            message:"All fields required for signup"
        })
    }
    if(password.length < 8){
        return res.status(400).json({
            message:"Password should have 8+ characters"
        })
    }

    const hashPassword=await bcrypt.hash(password,12);
    const result=await pool.query(`
        INSERT INTO users(full_name,email,hashed_password)
        VALUES($1,$2,$3) RETURNING full_name,email,role`,[trimName,trimEmail,hashPassword]
    );
    return res.status(201).json({
        message:"Account created successfully",
        data:result.rows[0]
    })
    
    } catch (error) {
        console.error(error);
        if(error.code === "23505"){
            return res.status(409).json({
                message:"Account exists"
            })
        }
        return res.status(500).json({
            message:"Error encountered in signup"
        })
        
    }
}