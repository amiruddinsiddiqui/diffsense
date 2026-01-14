const fs = require("fs");
const jwt = require("jsonwebtoken");
require("dotenv").config();


const privateKey = fs.readFileSync("secrets/diffmate-github-app.pem");

function generateAppJWT() {
    return jwt.sign(
        {
            iat: Math.floor(Date.now() / 1000) - 60,
            exp: Math.floor(Date.now() / 1000) + 600,
            iss: process.env.GITHUB_APP_ID,
        },
        privateKey,
        { algorithm: "RS256" }
    );
}

module.exports = generateAppJWT;