import { Request,Response,NextFunction } from "express";
import { login, signup } from "./auth.service";

const signupController = async(req:Request,res:Response,next:NextFunction)=>{
try {
  const {name,email,password,role} = req.body;
  const user = await signup(name,email,password,role);
  res.status(201).json({
    success:true,
    message: "User registered successfully",
    data:user,
  })
} catch (error) {
   next(error) 
}
}
const loginController = async(req:Request,res:Response,next:NextFunction)=>{
try {
  const {email,password} = req.body;
  const user = await login(email,password);
  res.status(200).json({
    success:true,
    message: "Login successful",
    data:user,
  })
} catch (error) {
   next(error) 
}
}



export {signupController,loginController};