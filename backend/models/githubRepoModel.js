const db = require('./../config/db.js');

class GithubRepo {
    static async findAllByUserId(userId) {
        const { data, error } = await db
            .from("github_events")
            .select(`
                id,
                repo_name,
                repo_owner,
                event_type,
                payload,
                llm_response,
                created_at
            `)
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) throw new Error(error.message);
        return data;
    }

    static async saveRepoEvent(repoEventData) {
        const { error } = await db
            .from("github_events")
            .insert(repoEventData);

        if (error) {
            throw new Error(error.message);
        }
    }
}

module.exports = GithubRepo;