const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "..", "localdb", "user.json");

function loadUsers() {
    if (!fs.existsSync(usersFile)) {
        fs.writeFileSync(usersFile, JSON.stringify([]));
    }
    return JSON.parse(fs.readFileSync(usersFile, "utf8"));
}

function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

module.exports = { loadUsers, saveUsers };
