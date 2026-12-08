import { Router } from "express";
import studentsRouter from "../routes/students.js";
import teachersRouter from "../routes/teachers.js";

const router = Router();

router.use("/students", studentsRouter);
router.use("/teachers", teachersRouter);

export default router;