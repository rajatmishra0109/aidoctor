import express from "express";
import pool from "../DB/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const router = express.Router();

export const signup= async(req, res) => {
    const {name, email, password} = req.body;
    try{
        const checkUser = await pool.query(
        "SELECT email FROM doctors WHERE email = $1",
        [email]
        );
    if (checkUser.rows.length > 0) {
      return res.status(400).json({ message: "User already exists" });  
    }
    else{
        const hashedPassword = await bcrypt.hash(password, 10);
        const newuser = await pool.query(
            "INSERT INTO doctors(name,email,password) values($1,$2,$3)",
            [name, email, hashedPassword]
        );
        res.status(201).json({ message: "User registered successfully" }    
        ) 
    }
}   catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error");
    }
}


export const login= async(req, res) => {
    const {email, password} = req.body;
    try{
        const user= await pool.query(
            "SELECT * FROM doctors WHERE email=$1",
            [email] 
        );
        if(user.rows.length == 0){
            return res.status(400).json({message: "Invalid Credentials"});
        }
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if(!validPassword){
            return res.status(400).json({message: "Invalid Credentials"});
        }
        const token= jwt.sign({
            userId: user.rows[0].id,
            email: user.rows[0].email
        },
        process.env.jwtSecret,
        {expiresIn: '1h'}
        );
        res.json({token});
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error")
        };
}


export const getDoctors= async(req, res) => {    
    try{
        const doctors= await pool.query(
            "SELECT id, name, email FROM doctors where id=$1",[req.user.userId]
        );
        res.json(doctors.rows);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Server Error")
        };
}