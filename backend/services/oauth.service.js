const db = require('../models/UserModel.js');

const createNewUser = async (name, email, githubUserId, accessToken) => {
        const user = {
                name,
                email,
                github_id:githubUserId,
                github_access_token: accessToken
        }
        return await db.save(user);
}

const findUserByGithubId = async (id) => {
        return await db.findOne(id);
}

module.exports = { createNewUser, findUserByGithubId };