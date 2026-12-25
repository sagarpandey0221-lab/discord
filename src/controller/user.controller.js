import { getMe } from "../service/user.service.js";

export const me = async (req,res)=>{
    const id = req.user?._id;
     const user = await getMe(id);

     return res.status(200).json({
        success:true,
        message:"user fetched successfully",
        data : user,
     })

}