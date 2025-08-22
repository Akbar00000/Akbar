import express from "express";
import { getCourses, saveCourses } from "../controller/db.js";
import { authMiddleware } from "../middleware/auth.js";
import { roleMiddleware } from "../middleware/role.js";

const router = express.Router();


router.get("/", authMiddleware, (req, res) => {
  res.json(getCourses());
});


router.get("/:id", authMiddleware, (req, res) => {
  const course = getCourses().find(c => c.id == req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });
  res.json(course);
});


router.post("/", authMiddleware, roleMiddleware("admin"), (req, res) => {
  const courses = getCourses();
  const course = { id: Date.now(), ...req.body };
  courses.push(course);
  saveCourses(courses);
  res.json(course);
});


router.put("/:id", authMiddleware, roleMiddleware("admin"), (req, res) => {
  let courses = getCourses();
  const course = courses.find(c => c.id == req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  Object.assign(course, req.body);
  saveCourses(courses);
  res.json(course);
});


router.delete("/:id", authMiddleware, roleMiddleware("admin"), (req, res) => {
  let courses = getCourses();
  const index = courses.findIndex(c => c.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Course not found" });

  courses.splice(index, 1);
  saveCourses(courses);
  res.json({ message: "Course deleted" });
});

export default router;
