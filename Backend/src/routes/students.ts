import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { toInt, text } from "../lib/helpers.js";

const router = Router();

const clean = (b: Record<string, unknown>) => ({
  first_name: text(b.first_name),
  surname: text(b.surname),
  age: toInt(b.age),
  email: text(b.email),
});

router.get("/", async (_req, res) => {
  res.json(await prisma.students.findMany({ orderBy: { student_id: "asc" } }));
});

router.get("/:id", async (req, res) => {
  const student = await prisma.students.findUnique({
    where: { student_id: Number(req.params.id) },
  });
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});

router.post("/", async (req, res) => {
  const last = await prisma.students.aggregate({ _max: { student_id: true } });
  const student_id = (last._max.student_id ?? 0) + 1;
  const created = await prisma.students.create({
    data: { student_id, ...clean(req.body) },
  });
  res.status(201).json(created);
});

router.put("/:id", async (req, res) => {
  const updated = await prisma.students.update({
    where: { student_id: Number(req.params.id) },
    data: clean(req.body),
  });
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await prisma.students.delete({ where: { student_id: Number(req.params.id) } });
  res.status(204).end();
});

export default router;