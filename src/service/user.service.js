import { findUserById } from "../dao/user.dao.js";
import ApiError from "../utils/ApiError.js";

export const getMe = async (id) => {
  const data = await findUserById(id);
  if (!data) throw new ApiError("unAuthorized person", 401);

  return data;
};
