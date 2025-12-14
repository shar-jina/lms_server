const mongoose=require('mongoose')

const lectureSchema=mongoose.Schema({
    lecturetitle:{
        type:String,
        required:true
    },
    videourl:{
        type:String

    },
    publicid:{
        type:String
    },
    ispreviewfree:{
        type:Boolean

    }


},{timestamps:true})
const lecture=mongoose.model("lecture",lectureSchema)
module.exports=lecture