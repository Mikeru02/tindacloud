import { Router } from "express";
import StoreController from "../../controllers/v2/storeController.js";
import authorization from "../../middlewares/authorization.js";
import authentication from "../../middlewares/authentication.js";

const storeRouter = new Router();
const store = new StoreController();

storeRouter.use(authorization);

storeRouter.post("/create", authentication, store.create.bind(store));

export default storeRouter;