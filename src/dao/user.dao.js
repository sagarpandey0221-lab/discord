import userModel from "../models/user.model.js"

export const findUserById = async(id)=>{
return await userModel.findById(id).select("+password");
}

export const findALlUser = async(currentUser,skip,limit)=>{
    return await userModel.find({_id:{$ne:currentUser}}).sort({createdAt:-1}).skip(skip).limit(limit);
}

export const countUsers = async (currentUserId) => {
  return await userModel.countDocuments({ _id: { $ne: currentUserId } });
};

