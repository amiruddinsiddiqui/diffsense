const db = require('../config/db.js');

class GithubRepo {
    static async findAllByUserId(userId) {
        const { data, error } = await db
            .from("github_events")
            .select(`*`)
            .eq("user_id", userId)
            .order("created_at", { ascending: false });

        if (error) throw new Error(error.message);
        return data;
    }

    static async saveRepoEvent(repoEventData) {
        const { error, data } = await db
            .from("github_events")
            .insert(repoEventData).select("id").maybeSingle();

        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async updateEventAnalysis(eventId, codeReview){
        const {error, data} = await db.from("github_events")
            .update({llm_analysis: codeReview}).eq("id", eventId).select(); // select: return this row

        if (error) {
            console.error("Supabase Update Event Analysis Error:", error);
            throw error;
        }
        return data;
    }
}

module.exports = GithubRepo;