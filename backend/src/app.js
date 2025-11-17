import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyparser from "body-parser";
import pool from "../src/DB/db.js";
//this file is heart of the application
//it initializes the express app and configures middleware
//here we can also set up routes in future
//routes -> router -> controllers -> services -> models -> database
import authRouter from "../src/routes/auth.route.js";
import patientRouter from "./routes/patient.route.js";
import quicktreatmentRouter from "./routes/quicktreatment.route.js";
const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
app.use(bodyparser.urlencoded({ extended: true }));

//test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(result.rows);
  } catch (e) {
    res.send(e.message);
  }
});

app.use("/api/v1/auth" ,authRouter);
app.use("/api/v1/patients", patientRouter);
app.use("/api/v1/quicktreatment", quicktreatmentRouter);
export default app;