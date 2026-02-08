const express = require("express");
const adminRoutes = express.Router();
const {
  signIn,
  signUp,
  addCourse,
  deleteCourse,
  updateCourse,
} = require("../Controller/adminController");

adminRoutes.post("/signIn", signIn);
adminRoutes.post("/signUp", signUp);
adminRoutes.post("/addCourse", addCourse);
adminRoutes.delete("/course/:courseId", deleteCourse);
adminRoutes.patch("/course/:courseId", updateCourse);

module.exports = adminRotues;
