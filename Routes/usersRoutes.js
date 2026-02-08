const express = require('express');
const { signIn, signUp, addCourseToUsers, usersCourses, allcourses } = require("../Controller/userController");
const userRoute = express.Router();
const { auth } = require('../Middleware/auth');

userRoute.post('/signIn', signIn);
userRoute.post('/signUp', signUp);
userRoute.post('/course/:courseId', auth, addCourseToUsers);
userRoute.get('/course', auth, usersCourses);
userRoute.get('/', allcourses);

module.exports = userRoute;
