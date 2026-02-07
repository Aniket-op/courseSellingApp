const express = require('express');
const cors = require('cors');
const userRoute = require('./Routes/usersRoutes');
require('dotenv').config();
app.use(cors());
app.use(express.json());


app.use(userRoute);


const app = express();
app.listen(3000);