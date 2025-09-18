const express = require("express");

const cors = require("cors");
const path = require("path");
const dotenv=require("dotenv").config();
const connectdb = require("./DBconfig/dbconfig")

const PORT = process.env.PORT || 5000;

const app=express();

app.use(cors());
app.use(express.json());

connectdb();

const itemsroute = require("./routes/itemsRoute");
app.use("/api/items",itemsroute);

const signupusers = require("./routes/signuproute");
app.use("/api/signup",signupusers);

app.listen(PORT,() => {
    console.log(`server is running on ${PORT}`)
})