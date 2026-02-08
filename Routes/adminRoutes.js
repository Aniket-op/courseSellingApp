const express = require("express");
const adminRoutes = express.Router();
const adminAuth = require("../Middleware/adminAuth.js");
const {
  signIn,
  signUp,
  addCourse,
  deleteCourse,
  updateCourse,
} = require("../Controller/adminController");

adminRoutes.post("/signIn", signIn);
adminRoutes.post("/signUp", signUp);
adminRoutes.post("/addCourse", adminAuth, addCourse);
adminRoutes.delete("/course/:courseId", adminAuth, deleteCourse);
adminRoutes.patch("/course/:courseId", adminAuth, updateCourse);

module.exports = adminRoutes;
