require('dotenv').config()
const express=require('express')
const cors=require('cors')
const route=require('./routes/routes')
require('./connection/db')
const pfServer=express()

pfServer.use(cors())
pfServer.use(express.json())
console.log("sdfghjkl");

pfServer.use('/api',route)



const PORT=5000||process.env.PORT

pfServer.listen(PORT,()=>{
    console.log(`surver running at ${PORT}`); 

    
})