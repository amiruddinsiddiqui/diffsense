const db = require('../models/UserModel.js');

const findUser = async (githubId) => {
    try {
        return await db.findOne(githubId);
    } catch (e) {
        console.log(e);
        return null;
    }
}

const deleteUser = async (githubId) => {
    try {
        await db.deleteUser(githubId);
    } catch (e) {
        console.log(e);
        return null;
    }
}

module.exports = {findUser, deleteUser};