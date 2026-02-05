import {useEffect, useRef, useState} from "react";
import dayjs from "dayjs";

export function DiffFeed({diffData, onSelect}) {

    const diffRef = useRef(null);
    useEffect(() => {
        if (!diffRef.current) return;

        diffRef.current.scrollTop = diffRef.current.scrollHeight;
    }, [diffData]);


    return (
        <div className="col-span-3 bg-zinc-900 rounded-lg p-3 flex flex-col">

            <h3 className="text-sm font-semibold text-zinc-400 mb-2">
                Diffs
            </h3>

            <div
                ref={diffRef}
                className="
                          space-y-2
                          overflow-y-auto
                          flex-1
                          [scrollbar-width:thin]
                          [scrollbar-color:#52525b_transparent]
                          [&::-webkit-scrollbar]:w-1.5
                          [&::-webkit-scrollbar-track]:bg-transparent
                          [&::-webkit-scrollbar-thumb]:bg-zinc-600
                          [&::-webkit-scrollbar-thumb]:rounded-full
                          hover:[&::-webkit-scrollbar-thumb]:bg-zinc-500"
                style={{ maxHeight: "550px" }}
            >
                {diffData.length === 0 && (
                    <p className="text-xs text-zinc-500">No diffs yet</p>
                )}
                {diffData.map((diff) => (
                    <div
                        key={diff.id}
                        onClick={() => onSelect(diff)}
                        className="cursor-pointer rounded-md border border-zinc-800 px-3 py-2 hover:bg-zinc-800/60 transition"
                    >
                        <div className="flex justify-between">
                          <span className="text-sm font-medium truncate">
                            repo name: {diff.repo_name}
                          </span>
                            <span className="text-xs text-zinc-500">
                              {dayjs(diff.created_at).format("DD MMM YYYY, hh:mm A")}
                            </span>
                        </div>

                        <div className="mt-1 text-xs text-zinc-400">
                            {diff.event_type}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}