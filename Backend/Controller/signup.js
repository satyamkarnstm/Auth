const bcypt=require('bcrypt')
const UserModel=require("../Models/User")

const Signup=(async(req,res)=>{
    try {
        const {name,email,password}=req.body
        const user= await UserModel.findOne({email})
        if(user){
            return res.status(409).json({
                message:"user already existed; you can login",success:false
            })
        }
        const newuser= new UserModel({name,email,password})
        newuser.password= await bcypt.hash(password,10)
        await newuser.save()
        res.status(201).json({
        message:"Signup Sucessfully", success:true
        })
        
    } catch (error) {
        res.status(500).json({
            message: "server side problem", success: false
        })
    }
})
module.exports=Signup