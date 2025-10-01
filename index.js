const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = 3000;

// Middlewares
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(
    session({
        secret: process.env.SECRET_KEY || "secretkey",
        resave: false,
        saveUninitialized: true,
    })
);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
const authRoutes = require("./routes/authRoutes");
app.use("/", authRoutes);

// 404
app.use((req, res) => {
    res.status(404).render("404", { url: req.originalUrl });
});

// 500
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render("500", { error: err });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
