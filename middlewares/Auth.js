import jwt from 'jsonwebtoken';
import { User } from '../Models/User.js';

export const isAuth=async(req,res,next)=>{

    const token=req.header('Auth');

    if(!token){
        return res.json({message:"Login First..."})
    }

    const decoded=jwt.verify(token,"*&%&@*!")
    const id=decoded.userid;

    let user=await User.findById(id);
    if(!user){
        return res.json({message:"user not find....",success:false});
    }
    req.user=user;
    next();
}



