const db = require('../models/UserModel.js');

const createNewUser = async (name, email, githubUserId) => {
        const user = {
                name,
                email,
                github_id:githubUserId
        }
        return await db.save(user);
}

const findUserByGithubId = async (id) => {
        return await db.findOne(id);
}

module.exports = { createNewUser, findUserByGithubId };