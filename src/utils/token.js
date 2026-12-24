import jwt from "jsonwebtoken";
const generateToken = (payload,secret,time)=>{
return jwt.sign(payload,secret,{
   expiresIn:time
})
};

export default generateToken;
