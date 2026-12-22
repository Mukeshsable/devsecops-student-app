const express = require("express");

const app = express();

app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.send("Welcome to DevSecOps Student Application!");
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "Application is healthy"
    });
});

// Start application
const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
