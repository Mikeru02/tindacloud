import { Router } from "express";
import UserController from "../../controllers/v2/userController.js";
import authorization from "../../middlewares/authorization.js";
import authentication from "../../middlewares/authentication.js";

const userRouter = new Router();
const user = new UserController();

userRouter.use(authorization);

userRouter.post("/signup", user.create.bind(user));
userRouter.post("/verify", user.verify.bind(user));


export default userRouter;