// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const Contact = require("./models/contact.models");

import express, { Router } from "express";
const app = express();
// import mongoose from "mongoose";
// const Contact = require("./models/contact.models");
// import Contact from "./models/contact.models.js";
import ContactRoutes from "./routes/contacts.routs.js";
import connectDB from "./config/database.js";
const PORT = process.env.PORT;
// DATABASE CONNECTION
connectDB();
// mongoose.connect("mongodb://127.0.0.1:27017/contact-crud").then(() => {
//   console.log("database connected");
// });

// MIDDLEWARE
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false })); //? in route me se HTML form ka data ko accepts kare
app.use(express.static("public"));

// ROUTES
app.use("/", ContactRoutes);

app.listen(PORT, () => {
  console.log(`server start successfully on port ${PORT}.`);
});
