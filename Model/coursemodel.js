const mongoose=require('mongoose')

const courseSchema=new mongoose.Schema({
    coursetitle:{
        type:String,
        required:true
    },
    subtitle:{
        type:String
    },
    description:{
        type:String
    },
    category:{
        type:String,
        required:true
    },
    courselevel:{
        type:String,
        enum:["Beginner","Medium","Advanced"]

    },
    courseprice:{
        type:String
    },
    coursethumbnail:{
        type:String
    },
    entrolledstudents:[
    {   type:mongoose.Schema.Types.ObjectId,
        ref:"users"
}  
  ],
  lecture:[
    {   type:mongoose.Schema.Types.ObjectId,
        ref:"lecture"
    }  
  ],
  creator:[
    {  
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    }  

  ],
  ispublished:{
    type:Boolean,
    default:false
  }


},{timestamps:true})

const course=mongoose.model("course",courseSchema)
module.exports=course