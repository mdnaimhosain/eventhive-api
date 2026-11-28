import { Request,Response,NextFunction } from "express";
import { signup } from "./auth.service";

const signupController = async(req:Request,res:Response,next:NextFunction)=>{
try {
  const {name,email,password,role} = req.body;
  const user = await signup(name,email,password,role);
  res.status(201).json({
    success:true,
    message:"SignUp SuccessFully",
    data:user,
  })
} catch (error) {
   next(error) 
}
}
export {signupController};