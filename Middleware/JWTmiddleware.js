const jwt=require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt middleware");
    const token=req.headers['authorization'].split(" ")[1]

    if(token){
        try{
           const jwtresponse= jwt.verify(token,process.env.JWT_PSWD)
           console.log(jwtresponse);
           req.userid=jwtresponse.userid
           next()
           

        }
        catch(err){
            res.status(401).json("authorization failed !... please login")

        }
    }
    else{
        res.status(401).json("authorisation failed !... token is missing")
    }

    
}
module.exports=jwtMiddleware