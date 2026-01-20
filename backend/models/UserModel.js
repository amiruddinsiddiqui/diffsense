const db = require('../../common/config/db.js');
const e = require("express");

class User{
    static async findOne(githubUserId){
        const {data, error} = await db.from("users").select("*").eq("github_id", githubUserId).maybeSingle();
        if(error){
            throw new Error(error.message);
        }else {
            return data;
        }
    }

    static async save(user){
        const {data, error} = await db.from('users').insert(user).select();
        if(error){
            throw new Error(error.message);
        }else {
            return data;
        }
    }

    static async deleteUser(githubUserId){
        const {error} = await db.from('users').delete().eq("github_id", githubUserId);
        if (error) {
            throw e;
        }
    }
}

module.exports = User;

