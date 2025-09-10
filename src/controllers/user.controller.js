const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const generateToken = (id, role) => jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "30d" });

const register = async (req, res) => {

  try{

    const { name, email, password, role } = req.body;
    if(!name || !email || !password ){
      return res.status(400).json({ message: "All fields are required" });
    }

    let user= await User.findOne({email})
    if(user){
        return res.status(400).json({msg:"User already exist with this email"})
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || "user"
    })

        res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)

    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




const login = async (req, res)=>{
    try{
        const {email,password}= req.body;
        if(!email || !password){
            return res.status(400).json({msg:"All fields are required"})
        }

        const user= await User.findOne({email});
        if(!user){
            return res.status(400).json({msg:"Invalid credentials"})
        }

        const isMatch= await bcrypt.compare(password,user.password)
        if(isMatch){
             res.json({
            _id: user._id,
             name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role)
        })}
        else{
            return res.status(400).json({msg:"Invalid credentials"})
        }

    }
        catch (error) {
        res.status(500).json({ message: error.message });
  }

}


const getprofile=async(req,res)=>{
    try{
        const user= await User.findById(req.user.userId).select("-password")
        res.json(user)
    }
    catch(err){
        console.error(err.message);
        res.status(500).json({message:"Server error"})
    }

}


module.exports={register,login,getprofile}
