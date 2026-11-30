import jwt from 'jsonwebtoken';
export const authenticate = (req,res,next)=>{
    try {
        const authHeader=req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message:"Invalid or missing authorization header"
            })
        }
        const token=authHeader.split(" ")[1];
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next()
    } catch (error) {
        console.error(error);
        res.status(401).json({
            message:"Invalid or expired token"
        })
        
    }
}


export const authorizeOrganiser=(req,res,next)=>{
        if(req.user.role  !== "organiser"){
            return res.status(403).json({
                message:"Access denied"
            })
        };
        next()
 
}