// ======================================================
// 26/12/2026
// POST, GET, DELETE AND PATCH METHODS WITH MONGODB
// ======================================================

const express = require('express');
const notemodel = require("./models/note.model");

const app = express();

app.use(express.json()); // Middleware required to get data in req.body


// ======================================================
// 1. POST API - Creating a Note
// ======================================================

app.post("/notes", async (req, res) => {

    const data = req.body;

    await notemodel.create({  // create() method is used to write data
        title: data.title,
        description: data.description
    });

    res.status(201).json({
        message: "Note created successfully"
    });
});


// ======================================================
// 2. GET API - Fetching All Notes
// ======================================================

app.get("/notes", async (req, res) => {

    const notes = await notemodel.find(); // find() method fetches data
    // find() method always returns an array

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    });
});


// ======================================================
// 3. DELETE API - Deleting a Note
// ======================================================

app.delete("/notes/:id", async (req, res) => {

    const id = req.params.id;

    await notemodel.findOneAndDelete({
        _id: id // We use _ before id because MongoDB stores it as _id
    });

    res.status(200).json({
        message: "Note deleted successfully"
    });
});


// ======================================================
// 4. PATCH API - Updating a Note
// ======================================================

app.patch("/notes/:id", async (req, res) => {

    const id = req.params.id;
    const description = req.body.description;

    await notemodel.findOneAndUpdate(
        { _id: id },
        { description: description }
    );

    res.status(200).json({
        message: "Note updated successfully"
    });
});


// ======================================================
// 5. findOne() METHOD - Fetching a Specific Note
// ======================================================

// findOne() method returns the first matching document.
// It returns one document or null if no match is found.

// This is an alternative GET API example.
// Use this instead of the GET /notes route above
// when you want to fetch a specific note by title.

/*
app.get("/notes", async (req, res) => {

    const notes = await notemodel.findOne({
        title: "this is title"
    });

    res.status(200).json({
        message: "Note fetched successfully",
        notes: notes
    });
});
*/


// ======================================================
// EXPORTING APP
// ======================================================

module.exports = app;