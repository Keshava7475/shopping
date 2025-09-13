import e from "express";
import { loginUser, registerUser, adminPanel } from "../controllers/userController.js";

const userRouter = e.Router()

userRouter.post('/login', loginUser)
userRouter.post('/register', registerUser)
userRouter.post('/admin', adminPanel)

export default userRouter