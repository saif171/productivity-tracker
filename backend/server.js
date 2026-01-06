const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Usage = require("./models/Usage");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/productivity");

const PRODUCTIVE_SITES = ["github.com", "leetcode.com", "stackoverflow.com"];
const UNPRODUCTIVE_SITES = ["facebook.com", "instagram.com", "youtube.com"];

app.post("/track", async (req, res) => {
    const { domain, timeSpent } = req.body;

    let category = "neutral";
    if (PRODUCTIVE_SITES.includes(domain)) category = "productive";
    if (UNPRODUCTIVE_SITES.includes(domain)) category = "unproductive";

    await Usage.create({ domain, timeSpent, category });
    res.send({ status: "saved" });
});

app.get("/report", async (req, res) => {
    const data = await Usage.find();
    res.json(data);
});

app.listen(4000, () => {
    console.log("Backend running on http://localhost:4000");
});
