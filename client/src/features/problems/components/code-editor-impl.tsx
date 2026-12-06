"use client";

import Editor, { loader, type OnMount } from "@monaco-editor/react";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import type { Language } from "../schemas";
import { LANGUAGES } from "../schemas";

// Serve Monaco from our own origin (copied to /public/monaco by scripts/copy-monaco.mjs).
loader.config({ paths: { vs: "/monaco/vs" } });

interface CodeEditorImplProps {
  value: string;
  language: Language;
  onChange: (value: string) => void;
  onRun: () => void;
}

export default function CodeEditorImpl({ value, language, onChange, onRun }: CodeEditorImplProps) {
  const { resolvedTheme } = useTheme();
  const runRef = useRef(onRun);
  useEffect(() => {
    runRef.current = onRun; // the editor's command is registered once; keep it calling the latest handler
  }, [onRun]);

  const onMount: OnMount = (editor, monaco) => {
    // Ctrl/⌘ + Enter runs the sample tests
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current());
  };

  return (
    <Editor
      height="100%"
      path={`solution.${language}`}
      language={LANGUAGES.find((l) => l.value === language)?.monaco ?? "javascript"}
      value={value}
      onChange={(next) => onChange(next ?? "")}
      onMount={onMount}
      theme={resolvedTheme === "light" ? "prepdost-light" : "prepdost-dark"}
      options={{
        fontFamily: "'JetBrains Mono Variable', Consolas, monospace",
        fontSize: 13.5,
        lineHeight: 21,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 4,
        padding: { top: 14, bottom: 14 },
        renderLineHighlight: "line",
        smoothScrolling: true,
        overviewRulerLanes: 0,
        ariaLabel: "Solution code editor",
      }}
      beforeMount={(monaco) => {
        monaco.editor.defineTheme("prepdost-dark", {
          base: "vs-dark",
          inherit: true,
          rules: [],
          colors: { "editor.background": "#00000000" },
        });
        monaco.editor.defineTheme("prepdost-light", {
          base: "vs",
          inherit: true,
          rules: [],
          colors: { "editor.background": "#00000000" },
        });
      }}
      loading={<div className="p-4 text-[13px] text-fg-subtle">Loading editor…</div>}
    />
  );
}
