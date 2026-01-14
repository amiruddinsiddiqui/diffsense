const generateAppJWT = require("./githubAppJwt.js");

async function getInstallationToken(installationId) {
    const appJwt = generateAppJWT();
    const url = `https://api.github.com/app/installations/${installationId}/access_tokens`;
    const res = await fetch(
        url,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${appJwt}`,
                Accept: "application/vnd.github+json",
            },
        }
    );

    if (!res.ok) {
        throw new Error("Failed to get installation token");
    }

    const data = await res.json();
    return data.token; // short-lived
}

module.exports = getInstallationToken;
