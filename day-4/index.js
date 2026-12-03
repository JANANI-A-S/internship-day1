// const userName = "janani";
// const age = 18;
// const email = "janani@gmail.com";

// console.log("Name:", userName);
// console.log("Age:", age);
// console.log("Email:", email);

import express from "express";
import mongoose from "mongoose";
import College from "./models/College.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


// 1. CREATE - Insert new data
app.post("/college", async (req, res) => {
    try {
        const data = await College.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// 2. FIND - Get all records
app.get("/college", async (req, res) => {
    try {
        const data = await College.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 3. FIND ONE - Get one record
app.get("/college/:email", async (req, res) => {
    try {
        const data = await College.findOne({
            email: req.params.email
        });

        if (!data) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// 4. UPDATE - Update one record
app.put("/college/:email", async (req, res) => {
    try {
        const data = await College.findOneAndUpdate(
            { email: req.params.email },
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// 5. DELETE - Delete one record
app.delete("/college/:email", async (req, res) => {
    try {
        const data = await College.findOneAndDelete({
            email: req.params.email
        });

        if (!data) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json({ message: "Record deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});