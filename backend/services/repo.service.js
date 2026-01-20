const repoDb = require("../../common/model/githubRepoModel");
const userDb = require("../models/UserModel");

const getAllRepoFromGithub = async (user_id) => {
    try {
        const { github_access_token } = await userDb.findOne(user_id);
        const url = "https://api.github.com/user/repos";

        const res = await fetch(url, {
            headers:{
                Authorization: `Bearer ${github_access_token}`,
                Accept: "application/vnd.github+json",
                "User-Agent": "DiffMate-AI",
            }
        });
        if(!res.ok){
            throw new Error(`GitHub API error: ${res.status}`);
        }
        return await res.json();
    } catch (e) {
        console.log(e);
        return null;
    }
}

const saveRepoEvent = async (repoEvent) => {
    try {
        return await repoDb.saveRepoEvent(repoEvent);
    } catch (e) {
        console.log(e);
        return null;
    }
}

const repoEventAnalysis = async (githubId) => {
    try {
        const {id} = await userDb.findOne(githubId);

        return await repoDb.findAllByUserId(id);
    } catch (e) {
        console.log(e)
        return null;
    }
}

module.exports = {getAllRepoFromGithub, saveRepoEvent, repoEventAnalysis};
