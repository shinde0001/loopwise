"use client";
import { cpp } from "@codemirror/lang-cpp";
import { python } from "@codemirror/lang-python";
import { rust } from "@codemirror/legacy-modes/mode/rust";
import { shell } from "@codemirror/legacy-modes/mode/shell";
import { indentWithTab } from "@codemirror/commands";
import { HighlightStyle, indentUnit, StreamLanguage, syntaxHighlighting } from "@codemirror/language";
import { EditorState, StateEffect, StateField } from "@codemirror/state";
import { Decoration, EditorView, keymap, type DecorationSet } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useRef } from "react";
import type { Language } from "@/lib/runner/types";

const colors = HighlightStyle.define([
  { tag: [t.keyword, t.typeName, t.processingInstruction, t.modifier, t.controlKeyword, t.standard(t.typeName)], color: "var(--tk-key)", fontWeight: "600" },
  { tag: [t.string, t.character, t.special(t.string)], color: "var(--tk-str)" },
  { tag: [t.number, t.bool, t.null], color: "var(--tk-num)" },
  { tag: t.comment, color: "var(--tk-com)", fontStyle: "italic" },
]);

const setProblems = StateEffect.define<number[]>();
const problemLines = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(old, tr) {
    for (const e of tr.effects) if (e.is(setProblems)) {
      const lines = [...new Set(e.value)].filter((n) => n >= 1 && n <= tr.state.doc.lines).sort((a, b) => a - b);
      return Decoration.set(lines.map((n) => Decoration.line({ class: "cm-problem" }).range(tr.state.doc.line(n).from)));
    }
    return tr.docChanged ? Decoration.none : old;
  },
  provide: (f) => EditorView.decorations.from(f),
});

interface Props { value: string; language: Language; label: string; problems?: number[]; onChange: (code: string) => void; onRun?: () => void }

export function CodeEditor({ value, language, label, problems, onChange, onRun }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const latest = useRef({ onChange, onRun });
  useEffect(() => { latest.current = { onChange, onRun }; });

  useEffect(() => {
    const v = new EditorView({
      parent: host.current!,
      state: EditorState.create({
        doc: value,
        extensions: [
          keymap.of([{ key: "Mod-Enter", run: () => { latest.current.onRun?.(); return true; } }, indentWithTab]),
          basicSetup, language === "python" ? python() : language === "bash" ? StreamLanguage.define(shell) : language === "rust" ? StreamLanguage.define(rust) : cpp(), indentUnit.of("    "), EditorState.tabSize.of(4),
          syntaxHighlighting(colors), problemLines,
          EditorView.contentAttributes.of({ tabindex: "0", "aria-label": `${label}. Press Escape and then Tab to leave the editor.` }),
          EditorView.updateListener.of((u) => { if (u.docChanged) latest.current.onChange(u.state.doc.toString()); }),
        ],
      }),
    });
    view.current = v;
    return () => { v.destroy(); view.current = null; };
    // The editor owns its text after the start; later changes come through the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, label]);

  useEffect(() => {
    const v = view.current;
    if (v && v.state.doc.toString() !== value) v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: value } });
  }, [value]);
  useEffect(() => { view.current?.dispatch({ effects: setProblems.of(problems ?? []) }); }, [problems]);

  return <div ref={host} />;
}
