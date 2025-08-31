import { Router } from "express";

const userRouter = Router()

userRouter.get('/users',(req,res)=>res.send({title:'get all users'}))

userRouter.get('/:id',(req,res)=>res.send({title:'get user detail'}))

userRouter.post('/',(req,res)=>res.send({title:'CREATE NEW users'}))

userRouter.get('/:id',(req,res)=>res.send({title:'UPDAE  users'}))

userRouter.get('/:id',(req,res)=>res.send({title:'DELETE users'}))

export default userRouter;