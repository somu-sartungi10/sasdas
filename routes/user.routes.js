import { Router } from "express";
import { getUsers , getUser } from "../controllers/user.controller.js";
import authorize from "../middleware/auth.middleware.js";

const userRouter = Router()

userRouter.get('/',getUsers)

userRouter.get('/:id',authorize, getUser)

userRouter.post('/',getUser)

userRouter.put('/:id',(req,res)=>res.send({title:'UPDATE  users'}))

userRouter.delete('/:id',(req,res)=>res.send({title:'DELETE users'}))

export default userRouter;