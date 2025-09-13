const mongoose = require("mongoose")

mongoURL = 'mongodb+srv://admin:hellodhruv@votingapp.fle2nxm.mongodb.net/practice-13'

mongoose.connect(mongoURL)

const db = mongoose.connection
db.on("connected",()=>{
    console.log("db connected");
    
})
module.exports=db
