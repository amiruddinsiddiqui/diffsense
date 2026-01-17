const userRoute = require('./routes/user.route');
const githubAppJwt = require('./auth/githubAppJwt.js');

const webhookRoute = require('./routes/webhookRoute');
const oauthRoute = require("./routes/oauth.route.js");
const githubEventRoute = require('./routes/repo.route.js');
const cookieParser = require("cookie-parser");
const express = require("express");
const { jwtMiddleware } = require('./middlewares/jwt.js');

const app = express();

// app.use(express.json());
app.use(
    express.json({
        verify: (req, res, buf) => {
            req.rawBody = buf;
        },
    })
);

const logger = (req, res, next) => {
    console.log(`At [${new Date().toLocaleString()}] Request hit on endpoint: ${req.originalUrl}`)
    next();
}

app.use(cookieParser());
app.use(logger);

app.use('/webhook', webhookRoute);
app.use('/acc', jwtMiddleware, userRoute);
app.use('/user', jwtMiddleware, githubEventRoute);

// OAuth callback
app.use("/auth/github", oauthRoute);

app.get("/", (req, res)=>{
    return res.status(200).json({message:"Health is good"});
})

// Post-install redirect
app.get("/github/installed", (req, res) => {
    console.log("GitHub App installed successfully");
    res.send("GitHub App installed successfully");
});

module.exports = app;