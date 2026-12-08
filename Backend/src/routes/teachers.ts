import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { text } from "../lib/helpers.js";

const router = Router();

const clean = (b: Record<string, unknown>) => ({
  first_name: String(b.first_name ?? ""),
  surname: String(b.surname ?? ""),
  subject: text(b.subject),
  email: text(b.email),
});

router.get("/", async (_req, res) => {
  res.json(await prisma.teachers.findMany({ orderBy: { teacher_id: "asc" } }));
});

router.get("/:id", async (req, res) => {
  const teacher = await prisma.teachers.findUnique({
    where: { teacher_id: Number(req.params.id) },
  });
  if (!teacher) return res.status(404).json({ error: "Teacher not found" });
  res.json(teacher);
});

router.post("/", async (req, res) => {
  const created = await prisma.teachers.create({ data: clean(req.body) });
  res.status(201).json(created);
});

router.put("/:id", async (req, res) => {
  const updated = await prisma.teachers.update({
    where: { teacher_id: Number(req.params.id) },
    data: clean(req.body),
  });
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await prisma.teachers.delete({ where: { teacher_id: Number(req.params.id) } });
  res.status(204).end();
});

export default router;