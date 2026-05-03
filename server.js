const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* STORAGE */
let users = [];
let totalSubmissions = 0;
let totalProblems = 16;
let totalContests = 3;
let problems = [];

/* HOME */
app.get("/", (req, res) => {
res.send("CodeArena Backend Running 🚀");
});

/* =========================
SIGNUP
========================= */
app.post("/signup", (req, res) => {

const { email, password, role } = req.body;

const existingUser =
users.find(user => user.email === email);

if(existingUser){

return res.json({
message:"User already registered"
});

}

users.push({
email,
password,
role
});

res.json({
message:"Signup successful"
});

});

/* =========================
LOGIN
========================= */
app.post("/login", (req, res) => {

const { email, password } = req.body;

const foundUser = users.find(
user =>
user.email === email &&
user.password === password
);

if(foundUser){

res.json({
message:"Login successful",
role: foundUser.role
});

}else{

res.json({
message:"User not registered or wrong password"
});

}

});

/* =========================
SUBMISSION COUNT
========================= */
app.post("/submit", (req, res) => {

totalSubmissions++;

res.json({
message:"Submission counted"
});

});

/* =========================
ADD PROBLEM (ADMIN)
========================= */
app.post("/add-problem", (req, res) => {

const {
title,
level,
language,
statement,
hint,
input,
output,
solution
} = req.body;

problems.push({
title,
level,
language,
statement,
hint,
input,
output,
solution
});

totalProblems = 16 + problems.length;

res.json({
message:"Problem added successfully"
});

});

/* =========================
GET ALL PROBLEMS
========================= */
app.get("/problems", (req, res) => {

res.json(problems);

});

/* =========================
GET PROBLEMS BY LEVEL
========================= */
app.get("/problems/:level", (req, res) => {

const level = req.params.level;

const filtered =
problems.filter(
problem => problem.level === level
);

res.json(filtered);

});

/* =========================
LIVE STATS
========================= */
app.get("/stats", (req, res) => {

res.json({
users: users.length,
problems: totalProblems,
submissions: totalSubmissions,
contests: totalContests
});

});

/* =========================
START SERVER
========================= */
app.listen(3000, () => {

console.log("Server started on port 3000");

});