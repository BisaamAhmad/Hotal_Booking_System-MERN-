import upload from "../middleware/uploadMiddleware.js";
import Hotel from "../models/Hotel.js";
import {v2 as cloudinary} from "cloudinary";
import roomSchema from "../models/Room.js";
import { populate } from "dotenv";


// Api create New Room for hotel
export const createRoom = async (req, res)=>{
        try {
            const {roomType , pricePerNight , amenities} = req.body;
            const hotel = await Hotel.findOne({owner: req.auth.userId})

            if(!hotel) return res.json({success: false , message: "No Hotel Found"})

                // upload image form cloudianry 
            const uploadImages = req.files.map(async (file)=>{
               const response = await cloudinary.uploader.upload(file.path);
               return response.secure_url;
            })
            // wait for all upload to complete
            const images = await Promise.all(uploadImages)
            
            await roomSchema.create({
                hotel: hotel._id,
                roomType,
                pricePerNight : +pricePerNight,
                amenities: json.parse(amenities),
                images
            })

            res.json({success: true , message: "Room Created Successfully"})

        } catch (error) {
            res.json({success: false , message: error.message})
        }
}


// Api to get All Room
export const getRooms = async (req, res)=>{
        try {
            const rooms = await Room.find({isAvailable: true}).populate({
                path: "hotel",
                populate:{
                    path: "owner",
                    select: "image"
                }
            }).sort({createdAt: -1});
            res.json({success: true, rooms});
        } catch (error) {
            res.json({success: false, message: error.message});
        }
}

// Api create New Room for specific hotel
export const getOwnerRooms = async (req, res)=>{
        try {
            const hotelData = await Hotel({owner: req.auth.userId})
            const rooms = await roomSchema.find({hotel: hotelData._id.toString()}).populate("hotels");
            res.json({success: true , rooms})
        } catch (error) {
            res.json({success: false , message: error.message})
        }
}


// Api to toggle availability Room 
export const toogleRoomAvailability = async (req, res)=>{
        try {
            const {roomId} = req.body;
            const roomData = await roomSchema.findById(roomId);
            roomData.isAvailable = !roomData.isAvailable;
            await roomData.save();
            res.json({success: true , message: "Room Availiability Updated"})
        } catch (error) {
            res.json({success: false , message: error.message})
        }
}