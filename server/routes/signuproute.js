const express = require("express");

const router = express.Router();
const validToken = require("../Middleware/Validtoken")

const {adduser,loginuser,alluser,currentuser} = require("../Controller/Signup")

router.post("/",adduser);

router.post("/login",loginuser);

router.get("/",alluser);

router.get("/currentuser",validToken,currentuser);

module.exports = router;

