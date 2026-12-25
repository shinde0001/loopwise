"use client";
import { useState } from "react";
import type { Language } from "@/lib/runner/types";
import { Workbench } from "./Workbench";

const START: Record<Language, { name: string; code: string }> = {
  c: { name: "C", code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello! This is my first program.\\n");\n    return 0;\n}\n' },
  cpp: { name: "C++", code: '#include <iostream>\n\nint main() {\n    std::cout << "Hello! This is my first program.\\n";\n    return 0;\n}\n' },
  bash: { name: "Bash", code: 'echo "Hello! This is my first script."\nls\n' },
  python: { name: "Python", code: 'print("Hello! This is my first program.")\n' },
  rust: { name: "Rust", code: 'fn main() {\n    println!("Hello! This is my first program.");\n}\n' },
};

export function Playground() {
  const [language, setLanguage] = useState<Language>("c");
  return (
    <>
      <div className="row" style={{ marginBottom: "1rem" }}><label>Language <select value={language} onChange={(e) => setLanguage(e.target.value as Language)}>{Object.entries(START).map(([id, l]) => <option key={id} value={id}>{l.name}</option>)}</select></label><span className="small muted">Ctrl + Enter runs your code</span></div>
      <Workbench key={language} title={`${START[language].name} program`} language={language} start={START[language].code} draftKey={`draft/playground/${language}`} showInput />
    </>
  );
}
