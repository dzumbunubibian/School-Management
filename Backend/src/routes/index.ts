import { Router } from "express";
import studentsRouter from "./students.js";
import teachersRouter from "./teachers.js";

const router = Router();

router.use("/students", studentsRouter);
router.use("/teachers", teachersRouter);

export default router;