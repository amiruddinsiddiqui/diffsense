const db = require('../../common/config/db.js');

class githubInstallation {
    static async upsert(installationId, id){
        const { data, error} = await db.from("github_installations").upsert({
            installation_id: installationId,
            user_id: id,
            created_at: new Date().toLocaleDateString()
        });

        if(error){
            throw new Error(error.message);
        }
    }

    static async getUserId(installationId){
        const { data, error } = await db
            .from("github_installations")
            .select("user_id")
            .eq("installation_id", installationId)
            .maybeSingle();
        if(error){
            throw new Error(error.message);
        }
        else {
            return data;
        }
    }
}

module.exports = githubInstallation;




