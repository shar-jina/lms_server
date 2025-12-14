const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true

    },
    password:{
        type:String,
        required:true
    },
    description:{
        type:String,


    },
    role:{
        type:String,
        enum:["student","admin"],
        required:true
    },
    photo:{
        type:String,


    },
    entrolledcourse:[
      {  type:mongoose.Schema.Types.ObjectId,
        ref:"course"}
    ],
   
   
    



},{timestamps:true})

const users=mongoose.model("users",userSchema)
module.exports=users