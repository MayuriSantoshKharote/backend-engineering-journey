// ==========================================
// DATABASE CONNECTION USING MONGOOSE
// ==========================================

const dns = require("node:dns");

// Setting Google DNS servers
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");

// Creating database connection function
async function connectdb() {

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to DB");
}

module.exports = connectdb;


// ==========================================
// MY LEARNING EXPERIENCE
// ==========================================

// To be honest, this database connection took a lot of my time.
// It nearly took 1 hour to debug and connect successfully.
// But because of this experience, I learned many things
// related to networking, TLS handshaking, and DNS.