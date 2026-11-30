import express from "express";
import { createEvent } from "../Controllers/eventControls.js";
import { authenticate,authorizeOrganiser } from "../Middleware/auth.js";

const router=express.Router();


router.post('/events',authenticate,authorizeOrganiser,createEvent);


export default router;