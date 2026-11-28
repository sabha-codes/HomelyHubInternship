// in college admission fillup form , we already have checkboxes to be filled they are called as SCHEMA's
//SCHEMA : design of the form 
// Finished work : MODEL : actual form which you give  to students

//user Schema

import mongoose from "mongoose";
import validator from "validator";
import bcrypt from "bcrypt";
import crypto from "node:crypto";
import { kMaxLength } from "node:buffer";

const userSchema = new mongoose.Schema(
  {
    name:{
      type:String,
      required:[true,"Please enter your name"],
      trim:true,
      maxLength:[50, "your name cannot be longer than 50 characters"]
    },
 
email:{
  type: String,
  required: [true, "Please enter email ID"],
  unique: true,
  lowerCase: true,// converts to small letter before saving
  trim:true,
  validate:[validator.isEmail,"Please enter validate email address"]
},
password:{
  type:String,
  required: [true, "Please enter password"],
  minlength:[6,"Your password must be longer than 6 character"],
  select:false, 
},
passwordConfirm :{ //  passwordConfirm ---
type: String,
required: [true, "Please confirm your password"],
validate:{
  validator:function(el){
    return el === this.password
  },
  message:"Passwords are not the same !"
}
},
phoneNumber:{
  type: String, // cuz + comes in string as well
  required: true,
  unique:true,
  trim:true
},
role:{
  type: String,
  enum:["user","admin"],// means apart from user and admin nothing will be added that is what is called as enum
  default:"user"
},
avatar:{
  url:{type:String},
  public_id:{type:String}
},
passwordChangedAt:{
  type:Date
},
passwordResetToken:{
  type:String,
  select:false,
  index:true
},
passwordResetExpires:{
  type:Date,
  select:false,
},
},
{timestamps:true}

)

















//settings to not pass in response from server
// we hv writtened this cuz whatever user doc before converting to JSON doc it removes sensitive content
userSchema.set("toJSON",{
  transform:function (doc,ret){
    delete ret.password;
    delete ret.passwordConfirm;
    delete ret.passwordResetToken;
    delete ret.passwordResetExpires;
    delete ret._v;
    return ret;
  }
})

// password logic
//Hashing
userSchema.pre("save",async function(){
  if(!this.isModified("password")) return ; // if the password is not changed means skip and move on

  this.password = await bcrypt.hash(this.password,12)
  this.passwordConfirm = undefined;
})

//login check
//test123 = mwwflfkdlgkdk0657923kvwe;952f9
userSchema.methods.correctPassword = async function (candidatePassword, userPassword){
  return await bcrypt.compare(candidatePassword,userPassword)
}

//if our token password is stolen ,so jo hamara origina token jo hi work karna stop kardalna
userSchema.methods.changedPasswordAfter = function (JWTTimestamp){
  if(this.passwordChangedAt){
    const changedTimeStamp = parseInt(
      this.passwordChangedAt.getTime()/1000,
      10
    );
    return JWTTimestamp < changedTimeStamp
  }
  return false;
}

// forgot password
userSchema.methods.createPasswordResetToken = function(){
  const resetToken = crypto.randomBytes(32).toString("hex");
  this.passwordResetToken = crypto.createHash("sha256")
.update(resetToken)
.digest("hex");

this.passwordResetExpires = Date.now() +10 *60 *1000;
return resetToken;
  }

  const User = mongoose.model("User", userSchema);
  //in mongodb: users
  export {User};

  