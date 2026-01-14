const router = require('express').Router();
const webhook = require('./../controllers/webhook.controller.js');

router.post("/", webhook);

module.exports = router;