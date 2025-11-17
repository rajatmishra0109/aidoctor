import express from "express";
import pool from "../DB/db.js";
import { stat } from "fs";

export const addPatient = async (req, res)=>{
    const {
  firstName,
  lastName,
  dateOfBirth,
  gender,
  phone,
  email,
  address,
  city,
  state,
  zipCode,
  emergencyContact,
  emergencyPhone,
  bloodType,
  allergies,
  currentMedications,
  medicalHistory,
  insuranceProvider,
  insuranceNumber
} = req.body;

const doc_id= req.user.userId;

    try{
        const newPatient= await pool.query(
            "SELECT * FROM patients WHERE phone=$1",[phone]
        );
        if(newPatient.rows.length>0){
            return res.status(400).json({msg:"Patient already exists"});
        }
        const insertPatient= await pool.query(
            "INSERT INTO patients (doctor_id, first_name, last_name, date_of_birth, gender, phone, email, address, city, state, zip_code, emergency_contact, emergency_phone, blood_type, allergies, current_medications, medical_history, insurance_provider, insurance_number) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19) RETURNING *",
            [doc_id, firstName, lastName, dateOfBirth, gender, phone, email, address, city, state, zipCode, emergencyContact, emergencyPhone, bloodType, allergies, currentMedications, medicalHistory, insuranceProvider, insuranceNumber]  
        )
        res.status(201).send({msg:"Patient added successfully", patient: insertPatient.rows[0]});
    }
    catch(err){
        console.error(err.message);
        res.status(500).send("Server Error");
    }
}


export const getPatients= async (req, res)=>{
    const doc_id= req.user.userId;    
    try{
        const patients= await pool.query(
            "SELECT * FROM patients WHERE doctor_id=$1",[doc_id]
        );
        res.status(200).json({patients: patients.rows});
    }
    catch(err){
        console.error(err.message);
        res.status(500).send("Server Error");
    }   
}   


export const getPatientById = async (req, res) => {
    const patientId = parseInt(req.params.id);   // FIX 1
    const doc_id = req.user.userId;

    try {
        const result = await pool.query(
            "SELECT * FROM patients WHERE id = $1 AND doctor_id = $2",
            [patientId, doc_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ msg: "Patient not found" });
        }

        res.status(200).json({ patient: result.rows[0] });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
};
