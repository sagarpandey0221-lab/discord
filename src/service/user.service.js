import { countUsers, findALlUser, findUserById } from "../dao/user.dao.js";
import ApiError from "../utils/ApiError.js";

export const getMe = async (id) => {
  const data = await findUserById(id);
  if (!data) throw new ApiError("unAuthorized person", 401);

  return data;
};

export const getAllUserService = async (currentUser, page = 1, limit = 10) => {
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(50, Math.max(1, Number(limit) || 10));
  const skip = (safePage - 1) * safeLimit;

  const allUser = await findALlUser(currentUser, skip, safeLimit);
  if(!allUser) throw new ApiError("users not fetched",400);
  
  const totalUsers = await countUsers(currentUser);

  const totalPages = Math.ceil(totalUsers / safeLimit);
  return {
    allUser,
    pagination: {
      currentPage: safePage,
      limit: safeLimit,
      totalUsers,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
};


export const changePassService = async (password,newPass,id)=>{

  if(!password||!newPass) throw new ApiError("Both old and new password are required ",400);

  const user = await findUserById(id);
   if(!user) throw new ApiError("user not found",404);

   console.log("Body password:", password);
   console.log("DB password:", user.password);

  const  ismatch = await user.comparePass(password);
  if(!ismatch) throw new ApiError("wrong password",401);

  user.password = newPass;

  await user.save();

  return user;
};


