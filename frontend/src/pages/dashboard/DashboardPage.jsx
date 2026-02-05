import { DiffFeed } from "../../components/DiffFeed.jsx";
import {useEffect, useState} from "react";
import axios from "axios";
import {DiffCodeVisual} from "../../components/DiffCodeVisual.jsx";
import {DiffSeverity} from "../../components/DiffSeverity.jsx";
import {UserProfile} from "../UserProfile.jsx";
import {Link} from "react-router-dom";

export function DashboardPage() {
    const [diffData, setDiffData] = useState([]);
    const [selectedDiff, setSelectedDiff] = useState(null);


    useEffect(() => {
        const fetchDiff = async () => {
            const jwtToken = localStorage.getItem("jwt");
            if (!jwtToken) return;
            const response = await axios.get("http://localhost:3000/repo/processed", {
                headers:{
                    Authorization: `Bearer ${jwtToken}`,
                    "Content-Type":"application/json",
                }
            })
            setDiffData(response.data.response);
        }
        fetchDiff();
    }, []);



    return (
        <div className="h-screen overflow-hidden bg-zinc-950 text-zinc-200 flex flex-col">
            <title>Diff Dashboard</title>

            {/* Top Summary */}
            <div className="border border-orange-500/40 rounded-lg m-4 p-4 bg-zinc-900">
                <div className="flex items-center justify-between">

                    {/* Install Button */}
                    <a
                        href="https://github.com/apps/diffmateai/installations/new"
                        className="border border-green-800 bg-gray-800 px-3 py-2 rounded text-sm"
                    >
                        Install DiffSenseAI GitHub App
                    </a>

                    {/* Profile Avatar */}
                    <Link to="/profile">
                        <img
                            className="w-8 h-8 rounded-full border border-zinc-700 hover:ring-2 hover:ring-orange-500 transition cursor-pointer"
                            src="/frontend/src/assets/profile.png"
                            alt="avatar"
                        />
                    </Link>

                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-12 gap-4 px-4 h-screen pb-[20px]">

                {/* Files */}
                <DiffFeed diffData={diffData} onSelect={setSelectedDiff} />

                {/* Code */}
                <div className="col-span-6 bg-zinc-900 rounded-lg p-3 flex flex-col min-h-0">

                    <h3 className="text-sm font-semibold text-zinc-400 mb-2">
                        Code Diff Viewer
                    </h3>

                    <div className="flex-1 min-h-0">
                        {selectedDiff ? (
                            <DiffCodeVisual codeDiff={selectedDiff} />
                        ) : (
                            <p className="text-sm text-zinc-500">
                                Select a diff to view changes
                            </p>
                        )}
                    </div>

                </div>


                {/* Insights */}

                <div className="col-span-3 bg-zinc-900 rounded-lg p-3">
                    <h3 className="text-sm font-semibold text-zinc-400 mb-2">
                        Vulnerability Scan
                    </h3>
                    <div>
                        {selectedDiff ? (
                            <DiffSeverity codeDiff={selectedDiff} />
                        ) : (
                            <p className="text-sm text-zinc-500">
                                Select a diff to view code severity
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}