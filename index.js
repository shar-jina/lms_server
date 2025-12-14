const express=require('express')
const cors=require('cors')
require('dotenv').config()
require('./DB/db')
const router=require('./Route/route')



const lmserver=express()

lmserver.use(cors())
lmserver.use(express.json())
lmserver.use(router)
lmserver.use('/uploads',express.static('./uploads'))

PORT=process.env.PORT||3000

lmserver.listen(PORT,()=>{
    console.log(`the port run at ${PORT}`);
    
})

lmserver.get('/',(req,res)=>{
    res.result(200).send("the port run at port 3000")
})