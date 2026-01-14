const db = require('../config/db.js');

class User{
    static async find(){
        const {data, error} = await db.from('users').select('*');
        if(error){
            throw new Error(error.message);
        }else {
            console.log("in usermodel")
            return data;
        }
    }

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
}

module.exports = User;

