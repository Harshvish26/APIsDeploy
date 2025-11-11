import { User } from "../Models/User.js"; 
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken';

export const register=async(req,res)=>{
    const{name,email,password}=req.body;
    if(name=="" || email=="" || password=="")
        return res.json({Message:"All fields are required.."})

    let exitsuser=await User.findOne({email});
    if(exitsuser) 
        return res.json({message:"User already exits.",success:false})

    const hashpassword=await bcrypt.hash(password,10);
    const user=await User.create({name,email,password:hashpassword});
    
    res.json({Message:"User created successfully...",success:true,data:user});

}

export const login =async(req,res)=>{
    const{email,password}=req.body;

    if(email=="" || password=="")
        return res.json({Message:"All fields are required.."})

    const user=await User.findOne({email});
    if(!user)
        return res.json({message:"user not exits..",success:false})

    const validpass=await bcrypt.compare(password,user.password)

    const token=jwt.sign({userid:user._id},process.env.S_KEY)

    if(validpass){
        return res.json({message:"login successfully",token,success:true})
    }else{
        return res.json({message:"invalid password..",success:false})
    }
}






