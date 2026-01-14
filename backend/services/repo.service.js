const repoDb = require("../models/githubRepoModel");
const userDb = require("../models/UserModel")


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

const findAllUserRepo = async (user_id) => {
    try {
        return await repoDb.findAllByUserId(user_id);
    } catch (e) {
        console.log(e);
        return null;
    }
}

const saveRepoEvent = async (repoEvent) => {
    try {
        await repoDb.saveRepoEvent(repoEvent);
    } catch (e) {
        console.log(e);
        return null;
    }
}

module.exports = {findAllUserRepo, getAllRepoFromGithub, saveRepoEvent};
// id uuid primary key default gen_random_uuid(),
// user_id uuid references users(id) on delete cascade not null,
// repo_name text not null,
// repo_owner text not null,
// event_type text not null check ( event_type in ('push', 'pull_request') ),
// payload text not null, -- raw webhook JSON string
// llm_response text, -- raw LLM output

