const express = require("express");
const cors = require("cors");
const userRoute = require("./Routes/usersRoutes");
const adminRoutes = require("./Routes/adminRoutes");
const mongoose = require("mongoose");
const log = require("./Middleware/logs");
require("dotenv").config();
const app = express();
const connectToDB = async () => {
  mongoose
    .connect(process.env.mongooseURI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.error(err));
};
connectToDB();
app.use(cors());
app.use(express.json());
app.use(log);
app.get("/check", (req, res) => {
  res.send({ status: "working" });
});
app.use(userRoute);
app.use("/admin", adminRoutes);

app.listen(3000);
