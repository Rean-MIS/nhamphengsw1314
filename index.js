
require("dotenv").config();

const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const path = require("path");

const userRoute = require("./ROUTES/userRoute");

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "PUBLIC")));

// Routes
app.use("/", userRoute);

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "PUBLIC", "index.html"));
});

// Local Server Startup
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Export Express App for Vercel
module.exports = app;
