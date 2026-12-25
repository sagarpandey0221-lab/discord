import userModel from "../models/user.model.js"

export const findUserBYEmail = async(email)=>{
return await userModel.findOne({email}).select("+password");
};

export const createUser = async(data)=>{
return await userModel.create(data);
};

export const findUserById = async(id)=>{
return await userModel.findById(id);
}
