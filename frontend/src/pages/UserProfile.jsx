import { useEffect, useState } from "react";
import axios from "axios";
import {Link, useNavigate} from "react-router-dom";

export function UserProfile() {

    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const jwt = localStorage.getItem("jwt");
        if (!jwt) return navigate("/");

        // fetch user
        axios.get("http://localhost:3000/user/profile", {
            headers: { Authorization: `Bearer ${jwt}` }
        }).then(res => setUser(res.data.response));

        // fetch repos
        axios.get("http://localhost:3000/repo/all", {
            headers: { Authorization: `Bearer ${jwt}` }
        }).then(res => {
            setRepos(res.data.response || []);
        });

    }, []);

    function logout() {
        localStorage.removeItem("jwt");
        navigate("/");
    }

    async function deleteAccount() {
        if (!window.confirm("Delete account permanently?")) return;

        const jwt = localStorage.getItem("jwt");
        await axios.delete("http://localhost:3000/user/delete", {
            headers: { Authorization: `Bearer ${jwt}` }
        });

        localStorage.removeItem("jwt");
        navigate("/");
    }

    if (!user) return <p className="h-screen p-4 text-zinc-400 bg-gray-700">Loading profile...</p>;

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-200 p-6 space-y-6">
        <title>Profile</title>
            <Link
                to="/dashboard"
                className="bg-blue-950 p-1 rounded text-sm"
            >
                ← Dashboard
            </Link>

            {/* Header */}
            <div className="flex items-center justify-between bg-zinc-900 p-4 rounded border border-zinc-800">
                <div className="flex items-center gap-4">
                    <img
                        src="/frontend/src/assets/profile.png"
                        className="w-12 h-12 rounded-full border border-zinc-700"
                    />
                    <div>
                        <p className="font-semibold">{user?.name || "User"}</p>
                        <p className="text-sm text-zinc-500">{user.email}</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={logout}
                        className="text-sm px-3 py-1 rounded bg-red-500/20 text-red-400"
                    >
                        Logout
                    </button>
                    <button
                        onClick={deleteAccount}
                        className="text-sm px-3 py-1 rounded border border-red-600 text-red-500"
                    >
                        Delete
                    </button>
                </div>
            </div>

            {/* Repo List */}
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                <h2 className="font-semibold mb-3">Connected GitHub Repositories</h2>

                {repos.length === 0 && (
                    <p className="text-zinc-500 text-sm">
                        No repositories found.
                    </p>
                )}

                <div className="space-y-2">
                    {repos.map(repo => (
                        <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            className="block p-3 rounded bg-zinc-800 hover:bg-zinc-700 transition"
                        >
                            <div className="flex justify-between items-center">
                                <p className="font-medium">{repo.name}</p>
                                <span className="text-xs text-zinc-400">
                                    {repo.private ? "Private" : "Public"}
                                </span>
                            </div>

                            <p className="text-xs text-zinc-500">
                                {repo.language || "Unknown"}
                            </p>
                        </a>
                    ))}
                </div>
            </div>

        </div>
    );
}
