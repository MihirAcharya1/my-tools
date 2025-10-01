const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const { loadUsers, saveUsers } = require("../helpers/userHelper");
const { loadDeviceAttempts, saveDeviceAttempts } = require("../helpers/attemptHelper");

// Middleware: auth check
function isAuth(req, res, next) {
    if (req.session.user) return next();
    res.redirect("/signin");
}

// GET signup page
function getSignup(req, res) {
    res.render("signup", { error: null });
}

// POST signup
async function postSignup(req, res) {
    const { email, password } = req.body;
    let users = loadUsers();

    // Device attempt tracking
    let attempts = loadDeviceAttempts();
    const ip = req.ip;
    const today = new Date().toDateString();

    if (!attempts[ip] || attempts[ip].date !== today) {
        attempts[ip] = { date: today, count: 0 };
    }

    if (attempts[ip].count >= 3) {
        return res.render("signup", { error: "You have reached the max signup attempts for today (3)." });
    }

    if (users.find((u) => u.email === email)) {
        return res.render("signup", { error: "Email already exists" });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = { 
        id: uuidv4(), 
        email, 
        password: hashedPass, 
        created_at: new Date().toISOString(), 
        updated_at: new Date().toISOString() 
    };
    users.push(newUser);
    saveUsers(users);

    attempts[ip].count++;
    saveDeviceAttempts(attempts);

    res.redirect("/signin");
}

// GET signin
function getSignin(req, res) {
    res.render("signin", { error: null });
}

// POST signin
async function postSignin(req, res) {
    const { email, password } = req.body;
    let users = loadUsers();

    const user = users.find((u) => u.email === email);
    if (!user) {
        return res.render("signin", { error: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
        return res.render("signin", { error: "Invalid credentials" });
    }

    req.session.user = { id: user.id, email: user.email };
    res.redirect("/dashboard");
}

// Dashboard
function getDashboard(req, res) {
    res.render("dashboard", { user: req.session.user });
}

// Logout
function logout(req, res) {
    req.session.destroy(() => {
        res.redirect("/signin");
    });
}

module.exports = {
    isAuth,
    getSignup,
    postSignup,
    getSignin,
    postSignin,
    getDashboard,
    logout
};
