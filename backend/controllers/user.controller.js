const {findUser, deleteUser} = require('../services/user.service');
const db = require("../models/UserModel");

const userProfile = async (req, res) => {
    try {
        const { id } = req.user; // from jwt
        const userData = await findUser(id);
        const user = {
            name: userData.name,
            email: userData.email
        }
        return res.status(200).json({response:user});
    } catch (e) {
        return res.status(401).json({error:"user not found"});
    }
}

const userAccDel = async (req, res) => {
    try {
        const githubUserId = req.user.id; // from jwt
        await deleteUser(githubUserId);
        res.status(204);
    } catch (e) {
        console.log(e);
        res.status(500).json({error:"error occurred while deleting user"})
    }
}

module.exports = {userProfile, userAccDel};