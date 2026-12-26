import {
  changePassService,
  getAllUserService,
  getMe,
} from "../service/user.service.js";

export const me = async (req, res) => {
  const id = req.user?._id;
  const user = await getMe(id);

  return res.status(200).json({
    success: true,
    message: "user fetched successfully",
    data: user,
  });
};

export const allUser = async (req, res) => {
  const currentUser = req.user?._id;
  const { page = 1, limit = 10 } = req.query;

  const result = await getAllUserService(
    currentUser,
    Number(page),
    Number(limit),
  );

  return res.status(200).json({
    success: true,
    message: "users fetched successfully",
    data: result.allUser,
    pagination: result.pagination,
  });
};

export const changePassController = async (req, res) => {
  let { password, newPass } = req.body;
  const loggedInUser = req.user?._id;
  const updateUser = await changePassService(password, newPass, loggedInUser);

  return res.status(200).json({
    success: true,
    message: "password changed successfully",
    data: updateUser,
  });
};
