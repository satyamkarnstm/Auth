const mongoose=require("mongoose")

const db_url= process.env.url

mongoose.connect(db_url)
.then(()=>{
    console.log("db connected");
    
}).catch((eror)=>{
    console.log(eror);
    

})