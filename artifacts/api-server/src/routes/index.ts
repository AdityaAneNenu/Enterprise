import { Router, type IRouter } from "express";
import healthRouter from "./health";
import ogRouter from "./og";

const router: IRouter = Router();

router.use(healthRouter);
router.use(ogRouter);

export default router;
