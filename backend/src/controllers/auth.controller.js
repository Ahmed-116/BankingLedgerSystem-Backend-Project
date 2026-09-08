const { json } = require('express');
const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const { sendRegistrationEmail } = require('../service/email.service');
const blackListModel = require('../models/blackList.model');


async function registerUser(req, res) {
    try {
        const { name, email, password } = req.body;
        const isUserExists = await userModel.findOne({ email });
        if (isUserExists) {
            return res.status(422).json({ message: 'Email already exists' });
        }
        const user=await userModel.create({ name, email, password });

        jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) {
                console.error('Error generating token:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }
            res.cookie('token', token);
            res.status(201).json({ message: 'User registered successfully', 
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                },token: token})
            
         });
          await sendRegistrationEmail(user.email, user.name);
    }

    catch (error) {``
        console.error('Error registering user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

async function loginUser(req, res) {
   
        const{email,password}=req.body;
        const user=await userModel.findOne({email }).select("+password")
        if(!user){
            return res.status(401).json({
                message:"Email/Password is invalid"
            })
        }
        const isPasswordValid=await user.comparePassword(password)
        if(!isPasswordValid){
            return res.status(401).json({
                message:"Email/Password is invalid"
            })
        }
         jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' }, (err, token) => {
            if (err) {
                console.error('Error generating token:', err);
                return res.status(500).json({ message: 'Internal server error' });
            }
            res.cookie('token', token);
            res.status(201).json({ message: 'User loged successfully', 
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email
                },token: token})
         });
}

async function logoutUser(req, res) {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(400).json({ message: 'No token found' });
        }
        
        await blackListModel.create({ token });
        res.clearCookie('token');
        res.status(200).json({ message: 'User logged out successfully' });


    }catch (error) {
        console.error('Error logging out user:', error);
    }
}
 async function getCurrentUser(req, res) {
    res.status(200).json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });
}
  

module.exports = { registerUser ,loginUser, logoutUser, getCurrentUser};