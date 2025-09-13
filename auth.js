const jwt = require("jsonwebtoken")
require("dotenv").config()
const generateToken = (userdata)=>{
    return jwt.sign(userdata,process.env.JWT)
}


const authMiddelware = (req,res,next)=>{
    const authorization = req.headers.authorization;
    if(!authorization) return res.status(404).json({error : "token not found"})

        const token = req.headers.authorization.split(" ")[1]
         if(!token) return res.status(404).json({error : "unauthorized"})

            try {
                const decode = jwt.verify(token,process.env.JWT)
                req.user = decode
                  next()
            } catch (error) {
                console.log(error);
                
            }
}

module.exports = {generateToken,authMiddelware}
