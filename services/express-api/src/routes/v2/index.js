import { Router } from "express";

// Import all v2 routes here
import testRouter from "./test.js";
import userRouter from "./userRouter.js";
import storeRouter from "./storeRouter.js";

const v2 = Router();

// Mount routes
v2.use("/test", testRouter);
v2.use("/user", userRouter);
v2.use("/store", storeRouter);

export default v2;