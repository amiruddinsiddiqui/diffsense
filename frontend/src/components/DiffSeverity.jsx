import { useEffect, useRef } from "react";

export function DiffSeverity({ codeDiff }) {

    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.scrollTop = ref.current.scrollHeight;
        }
    }, [codeDiff]);

    if (!codeDiff) return null;

    const findings = codeDiff.llm_analysis?.findings || [];
    const summary = codeDiff.llm_analysis?.summary;

    const severityStyle = (s) => {
        if (s === "major_issue") return "text-orange-600";
        if (s === "minor_issue") return "text-yellow-400";
        if (s === "critical_security") return "text-red-400";
        return "text-green-400";
    };

    return (
        <div ref={ref} className="space-y-3 overflow-y-auto pr-1
              flex-1
              [scrollbar-width:thin]
              [scrollbar-color:#52525b_transparent]
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:bg-zinc-600
              [&::-webkit-scrollbar-thumb]:rounded-full
              hover:[&::-webkit-scrollbar-thumb]:bg-zinc-500
            " style={{ maxHeight: "550px" }}>

            {/* Findings */}
            {findings.map((f, i) => (
                <div key={i} className="bg-zinc-800 border border-zinc-700 rounded p-3 text-sm space-y-1">

                    <div className="flex justify-between">
                        <h4 className="font-semibold text-zinc-300">Finding</h4>
                        <span className={severityStyle(f.severity)}>
                            {f.severity}
                        </span>
                    </div>

                    <p><span className="text-zinc-500">Title:</span> {f.title}</p>
                    <p><span className="text-zinc-500">File:</span> {f.file_path}</p>
                    <p><span className="text-zinc-500">Line:</span> {f.line_range}</p>

                    <p className="text-zinc-400">{f.explanation}</p>

                    <pre className="bg-black/40 p-2 rounded text-xs overflow-x-auto">
                        {f.suggested_code}
                    </pre>

                </div>
            ))}

            {/* Summary */}
            {summary && (
                <div className="bg-zinc-900 border border-zinc-700 rounded p-3 text-sm space-y-1">
                    <h4 className="font-semibold text-zinc-300">Summary</h4>

                    <p>Major: {summary.major_issue}</p>
                    <p>Minor: {summary.minor_issue}</p>
                    <p>Good: {summary.good_practice}</p>
                    <p>Critical: {summary.critical_security}</p>
                </div>
            )}

        </div>
    );
}
