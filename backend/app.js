const express = require("express");
const userRoute = require('./routes/user.route');
const githubAppJwt = require('./auth/githubAppJwt.js');

const webhookRoute = require('./routes/webhookRoute');
const oauthRoute = require("./routes/oauth.route.js");
const githubEventRoute = require('./routes/repo.route.js');
const cookieParser = require("cookie-parser");
const { jwtMiddleware } = require('./middlewares/jwt.js');
const corsConfig = require('./config/cors.config.js')
const logger = require("./middlewares/logger.js");

const app = express();

app.use(corsConfig);

app.use(
    express.json({
        verify: (req, res, buf) => {
            req.rawBody = buf;
        },
    })
);

app.use(cookieParser());
app.use(logger);

// OAuth callback
app.use("/auth/github", oauthRoute);
app.use('/webhook', webhookRoute);
app.use('/user', jwtMiddleware, userRoute);
app.use('/repo', jwtMiddleware, githubEventRoute);

app.get("/health", (req, res)=>{
    return res.status(200).json({message:"Health is good"});
})

// Post-install redirect
app.get("/github/installed", (req, res) => {
    // console.log("GitHub App installed successfully");
    // res.send("GitHub App installed successfully");
    return res.redirect("http://localhost:5173/dashboard")
});

module.exports = app;