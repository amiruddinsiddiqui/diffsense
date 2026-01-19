async function postGithubComment(owner, repo, prNumber, token, comment) {
    const url = `https://api.github.com/repos/${owner}/${repo}/issues/${prNumber}/comments`;

    const formattedReview = comment.findings.map(f => {
        return `### ⚠️ ${f.title} (${f.severity})
            **File:** ${f.file_path} (Line: ${f.line_range})
            **Explanation:** ${f.explanation}
            **Suggested Fix:**
            \`\`\`
            ${f.suggested_code}
            \`\`\``;
        }).join('\n\n---\n\n');

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Authorization': `token ${token}`,
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'diffmateai'
        },
        body: JSON.stringify({ body: `### 🤖 AI Code Review\n\n${formattedReview}` })
    });
    if (!response.ok) {
        const errorData = await response.json();
        console.error("GitHub API Error:", errorData);
    }
}

module.exports = {postGithubComment};
