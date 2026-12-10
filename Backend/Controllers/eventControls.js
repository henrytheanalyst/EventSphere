import pool from "../db.js";
export const createEvent=async (req,res) => {
    try {
        if(
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body)
    ){
        return res.status(400).json({
            message:"Invalid request body passed"
        })
    }
    const {event_title,description,location,capacity,event_date}=req.body;
    if(
        typeof event_title !=="string" ||
        typeof description !=="string" ||
        typeof location !=="string" ||
        typeof capacity !=="number" ||
        typeof event_date !=="string"
    ){
        return res.status(400).json({
            message:"Incorrect values passed"
        })
    }

    if(!event_title.trim() || !description.trim()|| !location.trim()||!event_date ||!capacity){
        return res.status(400).json({
            message:"Kindly fill all the fields"
        })
    }
    if(capacity <= 0 || !Number.isInteger(capacity)){
        return res.status(400).json({
            message:"Kinldy insert a positive number"
        })
    }
    if(Number.isNaN(Date.parse(event_date))){
        return res.status(400).json({
            message:"Invalid event date"
        })
    }
    const result=await pool.query(
        `INSERT INTO events(event_title,description,location,capacity,event_date,organiser_id)
        VALUES($1,$2,$3,$4,$5,$6) RETURNING event_title,description,location,capacity,event_date`,[event_title,description,location,capacity,event_date,req.user.id]
    )
    return res.status(201).json({
        message:`${event_title} event created successfully`,
        event_info:result.rows[0]
    })
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message:"Error encountered in event creation"
        })
        
    }
}


export const getEvents=async(req,res)=>{
    try {
        const result=await pool.query(
            `
                    SELECT 
                    e.event_title,
                    e.description,
                    e.location,
                    e.capacity,
                    e.event_date,
                    e.image_url,
                    u.full_name AS Organiser
                    FROM users u
                    JOIN events e
                    ON e.organiser_id =u.id
            
            `
        );
        return res.status(200).json({
            message:"Events fetched successfuly",
            data:result.rows
        })
    } catch (error) {
        console.error(error);
        return  res.status(500).json({
            message:"Error encountered in getting events"
        })
        
    }
}