const { User, Course, CoursePurchased } = require('../Schema/Schema');
const z = require('zod');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const userObject = z.object({
    email: z.string().email(),
    password: z
        .string()
        .min(6, "Password too short")
        .max(30, "Password too long")
        .regex(/[a-z]/, "Must contain lowercase letter")
        .regex(/[A-Z]/, "Must contain uppercase letter")
        .regex(/[0-9]/, "Must contain number")
        .regex(/[!@#$%^&*]/, "Must contain special character"),
})

const userController = {
    signIn: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).send({ status: "you forget to enter Either email or password" });
            const result = userObject.safeParse({ email, password });
            if (!result.success) {
                return res.status(400).json({
                    errors: result.error.message
                });
            }
            const userExists = await User.findOne({ email });
            if (!userExists) return res.status(403).send({ status: "user doesn''t exist" });
            const isPasswordCorrect = await bcrypt.compare(password, userExists.password);
            if (!isPasswordCorrect) return res.send({ status: "Password is  incorrect" });
            const token = jwt.sign({ userId: userExists._id }, process.env.jwt_secret, { expiresIn: '1d' });
            res.send({ status: "sucess", token });
        } catch (err) {
            console.error(err);
            res.send({ status: "Server error" });
        }
    },
    signUp: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).send({ status: "you forget to enter Either email or password" });
            const result = userObject.safeParse({ email, password });
            if (!result.success)
                return res.status(400).json({
                    errors: result.error.message
                });
            const userExists = await User.findOne({ email });
            if (userExists) return res.send({ status: "user Exist" });
            const hashedPassword = await bcrypt.hash(password, 10);
            await User.create({ email, password: hashedPassword });
            res.send({ status: "Success" });
        } catch (err) {
            console.error(err);
            res.send({ status: "Server Error" });
        }
    },
    addCourseToUsers: async (req, res) => {
        try {
            const { courseId } = req.params;
            const isCourseExists = await Course.findOne({ _id: courseId });
            if (!isCourseExists) return res.send({ status: "Course doesn't exists" });
            const { user } = req;
            await CoursePurchased.create({ userId: user._id, courseId: courseId });
            res.send({ status: "success Course added successfully" });
        } catch (err) {
            console.error(err);
            res.send({ status: "Server Error Unable to add to purchase" });
        }
    },
    usersCourses: async (req, res) => {
        try {
            const { user } = req;
            const purchasedCourses = await CoursePurchased.find({ userId: user._id });
            res.send({ status: "Success", courses: purchasedCourses });
        } catch (err) {
            console.error(err);
            res.send({ status: "Server error Unable to get data" })
        }
    },
    allcourses: async (req, res) => {
        try {
            const allCourses = await Course.find();
            res.send({ status: "success", courses: allCourses });
        } catch (err) {
            console.log(err);
            res.send({ status: "Server Error: Can't fetch all courses" });
        }
    }
}

module.exports = userController;