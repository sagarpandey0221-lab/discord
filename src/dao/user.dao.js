import userModel from "../models/user.model.js"

export const findUserById = async(id)=>{
return await userModel.findById(id);
}
