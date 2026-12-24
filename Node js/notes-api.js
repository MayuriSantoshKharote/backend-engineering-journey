
//==========================================================================
// 23-12-2026
// CREATING A NOTES API USING EXPRESS.JS
//==========================================================================

// Importing Express
const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Temporary storage for notes
const notes = [];


//==========================================================================
// 1. POST METHOD - CREATE A NOTE
//==========================================================================

// This API receives a note from the frontend and stores it in the array.

app.post("/notes", (req, res) => {

    // Adding the incoming note to the notes array
    notes.push(req.body);

    res.status(201).json({
        message: "Note created successfully"
    });
});


//==========================================================================
// 2. GET METHOD - FETCH ALL NOTES
//==========================================================================

// This API sends all stored notes from the backend to the frontend.

app.get("/notes", (req, res) => {

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    });
});


//==========================================================================
// 3. DELETE METHOD - DELETE A NOTE
//==========================================================================

// API to delete a note from the server.

// We use ":" before index because it represents a dynamic value.
// Whatever comes after ":" is treated as a route parameter.

app.delete("/notes/:index", (req, res) => {

    const index = req.params.index;

    // Deleting the note at the given index
    delete notes[index];

    res.status(200).json({
        message: "Note deleted successfully"
    });
});


//==========================================================================
// EXPORTING THE APP
//==========================================================================

module.exports = app;


//==========================================================================
// WORKFLOW
//==========================================================================

/*
Frontend
   |
User writes a note
   |
POST /notes
   |
Sends note to backend
   |
express.json()
   |
Reads the incoming JSON data
   |
notes.push(req.body)
   |
Adds the note to the array
   |
201 - Success!
   |
Sends confirmation to frontend
*/


//==========================================================================
// HTTP METHODS LEARNED
//==========================================================================

/*
POST   - Create a new note
GET    - Fetch all notes
DELETE - Delete a note
*/

// ==========================================
// PATCH METHOD
// ==========================================

// Updating only the description of a note

app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;

    const description = req.body.description;
    notes[index].description = description;

    res.status(200).json({
        message: "Note updated successfully"
    });
});

// Postman Body:
/*
{
    "description": "Updated Description of 1st"
}
*/


// ==========================================
// PATCH METHOD - Updating Multiple Fields
// ==========================================

app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;

    const description = req.body.description;
    notes[index].description = description;

    const title = req.body.title;
    notes[index].title = title;

    res.status(200).json({
        message: "Note updated successfully"
    });
});

// Postman Body:
/*
{
    "description": "Updated Description of 1st",
    "title": "Updated Title for 1"
}
*/