const express=require('express');
const app=require('./app');
const router=express.Router();
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const db=require('./db');
const registerdata=require('./src/modals/registerdata');
const cookie=require('cookie-parser');
router.post("/register", async (req, res) => {
    try {
        const { username, email, password_hash, full_name, bio } = req.body;

        if (!username || !email || !password_hash) {
            return res.status(400).json({ message: "Please fill all required fields" });
        }

        const hash = await bcrypt.hash(password_hash, 10);

        await registerdata(username, email, hash, full_name, bio);

      
        const token = jwt.sign(
            { email: email },
            "secret",
            { expiresIn: "1h" }
        );

        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "strict"
        });

        return res.status(201).json({ message: "User registered successfully" });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Error registering user" });
    }
});

router.post("/login",async (req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:"Please fill all the fields"});
        }
        const user=await logindata(email);
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const ismatch=await bcrypt.compare(password,user.password_hash)
        if(!ismatch){
            return res.status(400).json({message:"Invalid credentials"});
        }
        const token = jwt.sign(
            { email: email },
            "secret",
            { expiresIn: "1h" }
        );

        
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: "strict"
        });

        return res.status(201).json({ message: "User logged in successfully" });
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message:"Error logging in user"});
    }
    

})