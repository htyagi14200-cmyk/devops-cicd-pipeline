
const express = require("express");
const os = require("os");
const path = require("path");
const packageInfo = require("./package.json");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

// Health-check API
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Application information API
app.get("/api/info", (req, res) => {
    res.json({
        application: "DevOps Deployment Dashboard",
        version: packageInfo.version,
        environment: process.env.NODE_ENV || "development",
        hostname: os.hostname(),
        platform: os.platform(),
        runtime: process.version,
        status: "running"
    });
});

// Start server
if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`Application version: ${packageInfo.version}`);
    });
}

module.exports = app;
