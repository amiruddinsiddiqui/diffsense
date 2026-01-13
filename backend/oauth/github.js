const { GitHub } = require('arctic');
require('dotenv').config();

// github instance/object
const github = new GitHub(
    process.env.GITHUB_CLIENT_ID,
    process.env.GITHUB_CLIENT_SECRET,
    "http://localhost:3000/auth/github/callback"
);

module.exports = github;