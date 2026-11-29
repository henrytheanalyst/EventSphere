import express from "express";
import { register } from "../Controllers/auth.js";
const router=express.Router();

router.post('/signup',register);


export default router;