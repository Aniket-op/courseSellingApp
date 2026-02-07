const express = require('express');
const { signIn, signUp, addCourseToUsers, usersCourses, allcourses } = require("../Controller/userController");
const userRoute = express.Router();
userRoute.post('/signIn', signIn);
userRoute.post('/signUp', signUp);
userRoute.post('/:courseId', addCourseToUsers);
userRoute.get('/course', usersCourses);
userRoute.get('/', allcourses);
modules.export = userRoute;
