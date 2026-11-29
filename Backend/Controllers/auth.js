import pool from "../db.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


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



export const login=async (req,res) => {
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
    const {email,password}=req.body;
    if(
        typeof email !=="string" ||
        typeof password !== "string"
    ){
        return res.status(400).json({
            message:"Invalid data values passed"
        })
    }
    const trimEmail=email.toLowerCase().trim();

    if(!trimEmail || !password.trim()){
        return res.status(400).json({
            message:"All fields required for login"
        })
    }
  
    const record=await pool.query(`SELECT id,full_name,email,hashed_password,role FROM  users WHERE email=$1`,[trimEmail]);
    if(record.rows.length === 0){
        return res.status(401).json({
            message:"Invalid email or password"//avoiding phishing here
        })
    }
    const user=record.rows[0];
    const passMatch=await bcrypt.compare(password,user.hashed_password);
    if(!passMatch){
        return res.status(401).json({
            message:"Invalid email or password"//again avoiding phishing
        })
    }
    const token=jwt.sign(
        {
            id:user.id,
            email:user.email,
            role:user.role
        },
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    );
    return res.status(200).json({
        message:`Login successful ${trimEmail}`,
        token:token,
        user:{
            id:user.id,
            full_name:user.full_name,
            email:user.email,
            role:user.role
        }
    })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message:"Error encountered in login"
        })
        
    }
}