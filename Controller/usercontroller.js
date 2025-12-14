const users=require('../Model/usermodel')
const jwt=require('jsonwebtoken')
exports.registercontroller=async(req,res)=>{
    const{name,email,password}=req.body
    try{
        const existinguser=await users.findOne({email})
        if(existinguser){
            res.status(406).json("user already exist")
        }
        else{
            const userregister=new users({name,email,password,role:"student",photo:"",description:""})
            console.log(userregister);
            
            await userregister.save()

            res.status(200).json(userregister)
        }

    }
    catch(err){
        res.status(401).json(err)
        

    }

}
exports.logincontroller=async(req,res)=>{
    const{email,password}=req.body
    try{
        const existinguser=await users.findOne({email})
        if(existinguser){
            const token=jwt.sign({userid:existinguser._id},process.env.JWT_PSWD)
            res.status(200).json({user:existinguser,token})
            console.log(token);
            




        }


        else{
            res.status(404).json("invalid email or password")

        }
        
    }
     catch(err){
        res.status(401).json(err)
        

    }
}
exports.updateprofile=async(req,res)=>{
    console.log("inside the update profile controller");
    const userid=req.userid
    const{name,email,password,description,role,photo}=req.body
    const uploadimg=req.file?req.file.filename:photo
    try{
        const updateuser=await users.findByIdAndUpdate({_id:userid},{name,email,password,description,role,photo:uploadimg},{new:true})
        res.status(200).json(updateuser)


    }
    catch(err){
        res.status(401).json(err)

    }

    
    

}

