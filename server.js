import express from 'express';
import mongoose from 'mongoose';
import userRouter from './routers/user.js'
import contactRouter from './routers/contact.js'

import { config } from 'dotenv';

const app=express();
app.use(express.json())

config({path:'.env'})

app.get('/',(req,res)=>{
    res.json({message:"welcome to nodejs mastary course"})
})

app.use('/api/user/',userRouter);

app.use('/api/contact/',contactRouter);

mongoose.connect(process.env.MONGO_URL,{
    "dbName":"RevisionNode10Nov"
}).then(()=>console.log("MongoDb Connected...")).catch((err)=>console.log(err));

let port=process.env.PORT;

app.listen(port,()=>console.log(`server is running on port ${port}`));
