const errorMiddleware = (error,req,res,next)=>{

    const statuscode = error.statuscode||500;
    const message = error.message || "Internal server error";

    return res.status(statuscode).json({
        success:false,
        message,
        error:error.error || [],
    })

}


export default errorMiddleware;