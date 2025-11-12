import User from "../models/User.js";

// Middle ware to check is user authenticated

export const protect = async (req ,res ,next)=>{
    const {userId} = req.auth;

    if(!userId){
        res.json({success: false , message: "Not Authenticated"})
    }else{
        const user = await user.findById(userId);
        req.user = user;
        next()
    }
}