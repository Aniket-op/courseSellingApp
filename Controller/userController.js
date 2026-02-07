const { User, Course } = require('../Schema/Schema');
const z = require('zod');
const jwt = require('jsonwebtoken');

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
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).send({ status: "you forget to enter Either email or password" });
        const result = userObject.safeParse({ email, password });
        if (!result.success)
            return res.status(400).json({
                errors: result.error.errors
            });
        const userExists = await User.findOne({ email });
        if (!userExists) return res.status(403).send({ status: "user doesn''t exist" });
        const isPasswordCorrect = await  bcrypt.compare(password, userExists.password);
        if (!isPasswordCorrect) return res.send({ status: "Password is  incorrect" });
        const token = jwt.sign({ userId: userExists._id }, process.env.jwt_secret , {expiresIn:'1d'});
        res.send({ status: "sucess", token });
    },
    signUp: async (req, res) => {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).send({ status: "you forget to enter Either email or password" });
            const result = userObject.safeParse({ email, password });
            if (!result.success)
                return res.status(400).json({
                    errors: result.error.errors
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
        const {courseId} = req.params;
        


    },
    usersCourses: async (req, res) => {

    },
    allcourses: async (req, res) => {

    }
}

module.exports = userController;