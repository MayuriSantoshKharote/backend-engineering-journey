
//==========================================================================
// 22-12-2026
// EXPRESS.JS - PRINTING RESPONSES ON SERVER
//==========================================================================

// Express.js is a Node.js framework used to build web servers and APIs.

//==========================================================================
// 1. PRINTING RESPONSE ON SERVER
//==========================================================================

// User requesting on "/"

const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(3000);


//==========================================================================
// 2. PRINTING TWO RESPONSES ON TWO DIFFERENT REQUESTS
//==========================================================================

const express2 = require("express");

const app2 = express2();

app2.get("/", (req, res) => {
    res.send("Hello World");
});

app2.get("/about", (req, res) => {
    res.send("Hey! You are on about page");
});

app2.listen(3001);
