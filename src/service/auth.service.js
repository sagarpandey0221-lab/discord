import { createUser, findUserBYEmail } from "../dao/auth.dao.js";
import generateToken from "../utils/token.js";
import ApiError from "../utils/ApiError.js";

 export const token = (user)=>{
   
  const AccessToken = generateToken(
    {id:user._id},
    process.env.JWT_ACCESS_KEY,
    "15m"
  );

  const RefreshToken = generateToken(
    {id:user._id},
    process.env.JWT_REFRESH_KEY,
    "24h"
);

return {
    AccessToken,
    RefreshToken,
};
};



export const registerUser = async(data)=>{
let {name,email} = data;
if(!name||!email) throw new ApiError("fields must be required",400);

let isExisted = await findUserBYEmail(email);

if(isExisted) throw new ApiError("user already existed",409);

const newUser = await createUser(data);  

return newUser;

};

export const loginUser = async (data)=>{

let {email,password} = data ; 
if(!email||!password) throw new ApiError("fields must be required",400);

const isExisted = await findUserBYEmail(email);
if(!isExisted) throw new ApiError("user not registerd",404);

const isPasswordValid = await isExisted.comparePass(password);
if(!isPasswordValid) throw new ApiError("invalid credientials",401);

return isExisted ;


};
