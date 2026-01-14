const router = require('express').Router();
const { getGithubLoginPage, githubCallback } = require('./../controllers/oauth.controller.js');


router.get("/signup", getGithubLoginPage);

router.get("/callback", githubCallback);

module.exports =  router