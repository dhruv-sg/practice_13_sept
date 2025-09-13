const express = require("express")
const router = express.Router()
const Data = require("../model/dataModel")
const {generateToken,authMiddelware} = require("../auth")


router.post('/register',async (req,res) => {
    try {
        const data = req.body
        const newData = new Data(data)
        const response = await newData.save()

        const payload = {
            id:response.id,
            rollno:response.rollno,
            role:response.role
        }

        const token = generateToken(payload)

        console.log("data saved");
        res.status(200).json({response,token})
        
    } catch (error) {
        console.log(error);
        
    }
})

router.get("/all",authMiddelware,async (req,res) => {
    try {
if (req.user.role !== "teacher") {
            return res.status(403).json({ error: "Access denied" });
        }


        const data = await Data.find()
        
        console.log("data fetched");
        res.status(200).json({data})

        
    } catch (error) {
        console.log(error);
        
    } 
})

router.post("/login",async (req,res) => {
    try {
        const {email,password} =req.body
        const data = await Data.findOne({email:email})
        

        if(!data || !(await data.comparePassword(password))){
             return res.status(401).json({error:"invalid email or password"})
        }
        const payload = {
            id:data.id,
            rollno:data.rollno,
            role:data.role
        }

        const token = generateToken(payload)

         console.log("data fetched");
        res.status(200).json({token})


    } catch (error) {
        console.log();
        
    }
})

module.exports = router