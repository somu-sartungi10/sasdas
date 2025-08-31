import { Router } from "express";

const authRouter = Router();

import { signIn , signOut, signUp } from "../controllers/auth.controller";


authRouter.post('/sign-up',signUp);

authRouter.post('/sign-in', signIn);

authRouter.post('/sign-out', signOut);

// Add a GET route for testing

export default authRouter;