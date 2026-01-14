const { handleInstallation } = require("./githubAppInstallation.service");
const getInstallationToken = require("../auth/getInstallationToken");
const githubInstallationDb = require("../models/githubAppInstallationModel");
const fetchPushDiff = require("../utils/fetchPushDiff");
const {saveRepoEvent} = require("./repo.service");
const fetchPullRequest = require("../utils/fetchPullRequest");


const handleEvent = async (github_event, payload) => {
    try {
        if(github_event === "ping") return;

        if(github_event === "installation" && payload.action === 'created'){
            return await handleInstallation(payload);
        }

        if (!payload.installation?.id) {
            console.log("No installation info for event:", github_event);
            return;
        }

        const installationId = payload.installation.id;

        const installationToken = await getInstallationToken(installationId);
        if(!installationToken) return;

        const data = await githubInstallationDb.getUserId(installationId);
        if (!data) {
            console.error("Unknown installation");
            // return res.sendStatus(200);
            return;
        }
        const user_id = data.user_id;

        if (github_event === "push") {
            return await handlePushEvent(payload, user_id, installationToken, github_event);
        }
        else if(github_event === "pull_request"){
            return await handlePullRequestEvent(payload, installationToken);
        }
    } catch (e) {
        console.error("event handle function failed:", e);
        throw e;
    }
}


async function handlePushEvent(payload, user_id, installationToken, github_event){
    try {
        // const installationToken = await getInstallationToken(installationId);
        const { before, after, repository } = payload;

        const owner = repository.owner.login;
        const repo = repository.name;

        const diff = await fetchPushDiff(owner, repo, before, after, installationToken);

        const repoEvent = {
            user_id: user_id,
            repo_owner: owner,
            repo_name: repo,
            event_type: github_event,
            payload: JSON.stringify(diff),
            llm_response: null,
        };

        await saveRepoEvent(repoEvent);

        console.log("PUSH DIFF:\n", diff);
    } catch (err) {
        console.error("Push event failed:", err);
        throw err;
        // return res.sendStatus(500);
        // return res.status(500).json({ error: "Webhook failed to fetch push diff" });
    }
}


async function handlePullRequestEvent(payload, installationToken){
    try {
        // const installationToken = await getInstallationToken(installationId);
        const { pull_request, repository } = payload;

        const owner = repository.owner.login;
        const repo = repository.name;
        const prNumber = pull_request.number;

        const diff = await fetchPullRequest(owner, repo, prNumber, installationToken);
        console.log("PR DIFF:\n", diff);

    } catch (err) {
        console.error("Push event failed:", err);
        throw err;
        // return res.status(500).json({ error: "Webhook failed to fetch PR diff" });
    }
}

module.exports = {handleEvent};