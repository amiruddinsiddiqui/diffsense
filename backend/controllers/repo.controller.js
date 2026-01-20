const {repoEventAnalysis, getAllRepoFromGithub} = require('../services/repo.service');

const getAllUserRepoGithub = async (req, res) => {
    try {
        const {id} = req.user; // jwt payload
        const data = await getAllRepoFromGithub(id);

        return res.status(200).json({response: data});
    } catch (e) {
        return res.status(401).json({error:"repo not found"});
    }
}

const getAllRepoAnalysis = async (req, res) => {
    try {
        const {id} = req.user; // githubUserId
        const repoData = await repoEventAnalysis(id);
        return res.status(200).json({response : repoData});
    } catch (e) {
        return res.status(401).json({error:"repo not found"});
    }
}

module.exports = {getAllUserRepoGithub, getAllRepoAnalysis};