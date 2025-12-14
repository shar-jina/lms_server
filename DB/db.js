const mongoose=require('mongoose')
const connectionstring=process.env.CONNECTION_STRING
mongoose.connect(connectionstring).then(res=>{
    console.log("the server connected to the mongodb");
    
}).catch(err=>{
    console.log(err);
    

})