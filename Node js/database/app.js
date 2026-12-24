// ==========================================
// EXPRESS APP + DATABASE MODEL
// ==========================================

const express = require('express');
const notemodel = require("./models/note.model");

const app = express();

// Middleware to read JSON data from req.body
app.use(express.json());

// ==========================================
// POST API - Creating a Note in Database
// ==========================================

app.post("/notes", async (req, res) => {

    const data = req.body;

    await notemodel.create({
        title: data.title,
        description: data.description
    });

    res.status(201).json({
        message: "Note created successfully"
    });
});

module.exports = app;