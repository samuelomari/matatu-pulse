import {Router} from "express";
import {requireAuth} from "../middleware/auth.js";
import {listRoutes,listUpdates,createUpdate} from "../controllers/transportController.js";
const router=Router();router.get("/routes",listRoutes);router.get("/updates",listUpdates);router.post("/updates",requireAuth,createUpdate);export default router;
