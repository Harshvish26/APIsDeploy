import { Contact } from "../Models/Contact.js";

export const CreateContact=async(req,res)=>{
    const {name,email,phone,type}=req.body;

    if(!name || !email || !phone || !type){
        return res.json({message:"All Fields Are Required..."})
    }

    const exitsuser=await Contact.findOne({email});

    if(exitsuser)
        return res.json({message:"User Already Exits...",success:false})

    const contact=await Contact.create({name,email,phone,type,user:req.user});

    return res.json({message:"create contact successfully...",success:true,data:contact})

}


export const getAll=async(req,res)=>{
    const getcontact=await Contact.find();
    if(!getcontact){
        return res.json({message:"not find successfully...",success:false})
    }
    res.json({message:"Get All Contact successFully...",success:true,getcontact})
}

export const getById=async(req,res)=>{

    const id=req.params.id;

    const finduser=await Contact.findById(id);
    if(!finduser){
        return res.json({message:"user not find by ID",success:false})
    }
    return res.json({message:"find user by id successfully...",success:true,finduser})

}

export const updateContact=async(req,res)=>{
    const id=req.params.id;
    const {name,email,phone,type}=req.body;

    const userupdate=await Contact.findByIdAndUpdate(id,{
        name,email,phone,type
    },{new:true})

    if(!userupdate){
        return res.json({message:"user not update....❌",success:false})
    }
    return res.json({message:"user update successfully...",success:true,userupdate})
}


export const deleteContact=async(req,res)=>{

    const id=req.params.id;

    const deleteUser=await Contact.findByIdAndDelete(id);

    if(!deleteUser){
        return res.json({message:"user not deleted",success:false})
    }
    return res.json({message:"user deleted successfully...",success:true,deleteUser})
}
