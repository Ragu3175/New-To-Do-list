const Signup = require("../models/Signupmodel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const adduser = async(req,res) => {
    try{
        const {username,email,password} = req.body;
        const existuser = await Signup.findOne({email});
        if(existuser){
            return res.status(400).json({message:"user already exist"});
        }
        const hashedpassword = await bcrypt.hash(password,10);
        const user = await Signup.create({
            username,
            email,
            password:hashedpassword
        })
        res.status(201).json({message:"user is created",user})
    }catch(err){
        res.status(500).json({message:"server error while signup"})
    }
}

const loginuser = async(req,res) => {
    try{
        const {email,password} = req.body;
        const existuser = await Signup.findOne({email});
        if(!existuser){
            return res.status(401).json({message:"user not exist"});
        }
        const ispasswordvalid = await bcrypt.compare(password,existuser.password)
        if(!ispasswordvalid){
            
            return res.status(401).json({message:"incorrect passwors"})
        }
        const accesstoken = jwt.sign({
            user:{
                username:existuser.username,
                email:existuser.email,
                id:existuser._id}
            },process.env.ACCESS_TOKEN_SECRET,{expiresIn: "1h"}
        );
        return res.status(200).json({message:"Login succesfull",accesstoken})
    }catch(err){
        res.status(500).json({messsage:"server error while login"})
    }
}

const alluser = async(req,res) =>{
    try{
        const getalluser = await Signup.find({});
        res.status(200).json({message:"these are all the users",getalluser})
    }catch(err){
        res.status(500).json({message:"server error while get all users"})
    }
}


const currentuser = async(req,res) => {
    res.json(req.user);
}
module.exports = {adduser,loginuser,alluser,currentuser};