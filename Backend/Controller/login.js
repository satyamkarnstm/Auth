const UserModel=require("../Models/User")
const bycrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const login=(async(req,res)=>{
    const {email,password}=req.body
    const errormessage="login failed; email or password not correct"

    const user= await UserModel.findOne({email})
    if(!user){
        return res.status(403).json({
            message:errormessage,success:false
        })
    }
    const ispassequal= await bycrypt.compare(password,user.password)
    if(!ispassequal){
        return res.status(403).json({
            message:errormessage,success:false
        })
    }
    const jwtToken=jwt.sign(
        {email:user.email,id:user._id},
        process.env.jwt,
        {expiresIn:'24h'}
    )
    res.status(200).json({
        message:"login successfull",
        success:true,
        jwtToken,
        email,
        user:user.name
    })

})

module.exports=login