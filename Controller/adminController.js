const z = require("zod");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, Course } = require("../Schema/Schema");

const adminObject = z.object({
  email: z.string().email(),
  password: z
    .string()
    .min(6, "Password too short")
    .max(30, "Password too long")
    .regex(/[a-z]/, "Must contain lowercase letter")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain number")
    .regex(/[!@#$%^&*]/, "Must contain special character"),
});

const adminController = {
  signIn: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        return res
          .status(400)
          .send({ status: "you forget to enter Either email or password" });
      const result = adminObject.safeParse({ email, password });
      if (!result.success) {
        return res.status(400).json({
          errors: result.error.message,
        });
      }
      const userExists = await User.findOne({ email, role: "admin" });
      if (!userExists)
        return res.status(401).send({ status: "Invalid credentials" });

      const isPasswordCorrect = await bcrypt.compare(
        password,
        userExists.password,
      );
      if (!isPasswordCorrect)
        return res.status(401).send({ status: "Invalid credentials" });
      const token = jwt.sign(
        { adminId: userExists._id },
        process.env.jwt_secret,
        { expiresIn: "1d" },
      );
      res.send({ status: "sucess", token });
    } catch (err) {
      console.error(err);
      res.send({ status: "Server error" });
    }
  },
  signUp: async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        return res
          .status(400)
          .send({ status: "you forget to enter Either email or password" });
      const result = adminObject.safeParse({ email, password });
      if (!result.success)
        return res.status(400).json({
          errors: result.error.message,
        });
      const userExists = await User.findOne({ email });
      if (userExists) return res.send({ status: "user Exist" });
      const hashedPassword = await bcrypt.hash(password, 10);
      await User.create({ email, password: hashedPassword, role: "admin" });
      res.send({ status: "Success" });
    } catch (err) {
      console.error(err);
      res.send({ status: "Server Error" });
    }
  },
  addCourse: async (req, res) => {
    try {
      const { title, description, price } = req.body;
      if (!title || !description || !price)
        return res.send({ status: "you foget to enter any one field" });
      await Course.create({ title, description, price });
      res.send({ status: "course added successfully" });
    } catch (err) {
      console.error(err);
      res.send({ status: "Server Error can't add course" });
    }
  },
  deleteCourse: async (req, res) => {
    try {
      const { courseId } = req.params;
      const courseExists = await Course.findOne({ _id: courseId });
      if (!courseExists) return res.send({ status: "Course doesn;t exists" });
      await Course.deleteOne({ _id: courseExists._id });
      res.send({ status: "successfully delete" });
    } catch (err) {
      console.error(err);
      res.send({ status: "Server Error can't delete course" });
    }
  },
  updateCourse: async (req, res) => {
    try {
      const { courseId } = req.params;
      const { title, description, price } = req.body;
      const courseExists = await Course.findOne({ _id: courseId });
      if (!courseExists) return res.send({ status: "Course doesn't exists" });
      await Course.findByIdAndUpdate(
        courseId,
        { title, description, price },
        { new: true },
      );
      res.send({ status: "successfully updated" });
    } catch (err) {
      console.error(err);
      res.send({ status: "Server Error can't update course" });
    }
  },
};

module.exports = adminController;
