const userDb = require('./../models/UserModel');
const installGithubDb = require('./../models/githubAppInstallationModel');

const handleInstallation = async (payload) => {
    try {
        const installationId = payload.installation.id;
        const githubUserId = payload.sender.id;

        const user = await userDb.findOne(githubUserId);

        await installGithubDb.upsert(installationId, user.id);

        // https://github.com/apps/diffmateai/installations/new

        return;
    } catch (e) {
        console.log("Error while github app installation", e);
        throw e;
    }
}

module.exports = {handleInstallation}