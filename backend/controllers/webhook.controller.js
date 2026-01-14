const verifySignature = require('./../utils/verifySignature');
const githubWebhook = require('./../services/webhook.service.js');

require('dotenv').config();

const webhook = async (req, res) => {
    const signature = req.headers["x-hub-signature-256"];
    // console.log(signature);
    if (!signature) return res.sendStatus(400);

    const isValid = verifySignature(
        req.rawBody,
        signature,
        process.env.GITHUB_WEBHOOK_SECRET
    );

    if (!isValid) return res.sendStatus(401);

    const event = req.headers["x-github-event"];

    try {
        await githubWebhook.handleEvent(event, req.body);
        console.log("Webhook verified");
        return res.sendStatus(200);
    } catch (e) {
        console.error("Webhook error:", e);
        return res.sendStatus(500);
    }
}

module.exports = webhook;