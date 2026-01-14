const crypto = require("crypto");

function verifySignature(rawBody, signature, secret) {
    const hmac = crypto.createHmac("sha256", secret);
    const digest = "sha256=" + hmac.update(rawBody).digest("hex");

    return crypto.timingSafeEqual(
        Buffer.from(digest),
        Buffer.from(signature)
    );
}

module.exports = verifySignature;
