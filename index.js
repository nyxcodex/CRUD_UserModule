const express = require("express");
const mongoose = require("mongoose");
const enquiryRouter = require("./App/routes/web/enquiryRoutes");
require("dotenv").config();
let cors = require("cors");

const app = express();
app.use(cors());

app.use(express.json());

//Routes
app.use('/api/website/enquiry', enquiryRouter);

const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
