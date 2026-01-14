require('dotenv').config();

async function fetchPushDiff(owner, repo, before, after, token) {
    const url = `https://api.github.com/repos/${owner}/${repo}/compare/${before}...${after}`;

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github.v3.diff",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch push diff");
    }

    // response.text() converts raw bytes into a string
    return await response.text(); // unified diff
}

module.exports = fetchPushDiff;
