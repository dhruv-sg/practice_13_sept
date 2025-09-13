const mongoose = require("mongoose")
const bcrypt = require("bcrypt")

const dataSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true,
        enum:["student","teacher"],
        default:"student"
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    rollno:{
        type:Number,
        required:true
    },
    password:{
        type:String,
        default:"admin"
    },
   
}, {timestamps:true})

dataSchema.set("toJSON", {
    transform: function (doc, ret) {
        ret.createdAt = new Date(ret.createdAt).toLocaleString();
        ret.updatedAt = new Date(ret.updatedAt).toLocaleString();
        return ret;
    }})

dataSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next()

        const salt = await bcrypt.genSalt(10)
        this.password = await bcrypt.hash(this.password,salt)
        next()
})

dataSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        isMatch = await bcrypt.compare(candidatePassword,this.password)
        return isMatch
    } catch (error) {
        console.log(error);
        
    }
}

const Data = mongoose.model("data",dataSchema)
module.exports = Data