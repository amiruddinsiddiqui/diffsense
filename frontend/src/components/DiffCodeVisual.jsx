import { DiffEditor } from "@monaco-editor/react";

function parseUnifiedDiff(diffText) {
    const lines = diffText.split("\n");

    let oldCode = [];
    let newCode = [];

    for (const line of lines) {
        if (line.startsWith("+") && !line.startsWith("+++")) {
            newCode.push(line.substring(1));
        } else if (line.startsWith("-") && !line.startsWith("---")) {
            oldCode.push(line.substring(1));
        } else if (!line.startsWith("@@") &&
            !line.startsWith("diff") &&
            !line.startsWith("index") &&
            !line.startsWith("---") &&
            !line.startsWith("+++")) {
            oldCode.push(line);
            newCode.push(line);
        }
    }

    return {
        oldCode: oldCode.join("\n"),
        newCode: newCode.join("\n")
    };
}

export function DiffCodeVisual({ codeDiff }) {
    if (!codeDiff) return null;

    const parsedPayload = JSON.parse(codeDiff.payload);
    const { oldCode, newCode } = parseUnifiedDiff(parsedPayload);

    return (
        <DiffEditor
            height="100%"
            original={oldCode}
            modified={newCode}
            language="javascript"
            theme="vs-dark"
            options={{
                readOnly: true,
                minimap: { enabled: false },
            }}
        />
    );
}

