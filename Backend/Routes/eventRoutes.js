import express from "express";
import { createEvent,getEvents } from "../Controllers/eventControls.js";
import { authenticate,authorizeOrganiser } from "../Middleware/auth.js";

const router=express.Router();


router.post('/events',authenticate,authorizeOrganiser,createEvent);
router.get('/getEvents',authenticate,getEvents)


export default router;