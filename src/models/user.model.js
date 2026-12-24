import mongoose from "mongoose";
import bcrypt from "bcrypt";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3,
        maxlength:20,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
    password:{
        type:String,
        select:false,
        minlength:8,
    },
    googleId:{
        type:String,
        unique:true,
        sparse:true,
    },
    avtar:{
        type:String,
        default:"",
    }
},{
    timestamps:true,
});

userSchema.pre("save",function(){
    if(!this.isModified("password")) return ;
     this.password = bcrypt.hashSync(this.password,10);
})

userSchema.methods.comparePass = async function(password){
  return await  bcrypt.compare(password,this.password);
}

// models/user.model.js
userSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});

const userModel = mongoose.model("users",userSchema);

export default userModel;