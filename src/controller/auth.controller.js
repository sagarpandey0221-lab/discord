import {
  loginUser,
  registerUser,
  token,
} from "../service/auth.service.js";
export const registerController = async (req, res) => {
  const user = await registerUser(req.body);
  let saveToken = token(user);

  res.cookie("accessToken", saveToken.AccessToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", saveToken.RefreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000,
  });

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: user,
  });
};

export const loginController = async (req, res) => {
  const user = await loginUser(req.body);
  const saveToken = token(user);

  res.cookie("accessToken",saveToken.AccessToken,{
    httpOnly:true,
    sameSite:"lax",
    secure:"false",
    maxAge:15*60*1000,
  });
  res.cookie("refreshToken",saveToken.RefreshToken,{
    httpOnly:true,
    sameSite:"lax",
    secure:"false",
    maxAge:24*60*60*1000,
  });

  return res.status(200).json({
    success:true,
    message:"user logged successfully",
    data:user,
  });

};
