const fs = require("fs");
const path = require("path");

const deviceAttemptsFile = path.join(__dirname, "..", "localdb", "device_attempts.json");

function loadDeviceAttempts() {
    if (!fs.existsSync(deviceAttemptsFile)) {
        fs.writeFileSync(deviceAttemptsFile, JSON.stringify({}));
    }
    return JSON.parse(fs.readFileSync(deviceAttemptsFile, "utf8"));
}

function saveDeviceAttempts(data) {
    fs.writeFileSync(deviceAttemptsFile, JSON.stringify(data, null, 2));
}

module.exports = { loadDeviceAttempts, saveDeviceAttempts };
