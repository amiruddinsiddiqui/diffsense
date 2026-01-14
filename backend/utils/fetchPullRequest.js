require("dotenv").config();

async function fetchPullRequest(owner, repo, pullNumber, token) {
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${pullNumber}`;

    const response = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github.v3.diff",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch pull request diff");
    }

    return await response.text(); // unified diff text
}

module.exports = fetchPullRequest;
