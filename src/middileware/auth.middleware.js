import { findUserById } from "../dao/auth.dao.js";
import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";

const authMiddleWare = async (req, res, next) => {
  try {
    const  accessToken  = req.cookies?.accessToken;
    if (!accessToken) throw new ApiError("token not found", 401);

    const decodeToken = jwt.verify(accessToken, process.env.JWT_ACCESS_KEY);

    const user = await findUserById(decodeToken.id);
    if (!user) throw new ApiError("Invalid access token - user not found", 401);

    req.user = user;
    next();
  } catch (error) {
    console.log("error in authmiddile--->", error);
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return next(new ApiError("Invalid or expired token", 401));
    }
    return next(error);
  }
};

export default authMiddleWare;
