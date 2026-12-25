import { describe, expect, it } from "vitest";
import { runner, type Language } from "@/lib/runner";
import { LANGUAGES } from "@/lib/runner/types";

const run = (language: Language, code: string, stdin = "") => runner.run({ language, code, stdin });
const c = (body: string) => `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <unistd.h>\nint main(void) {\n${body}\nreturn 0; }`;

describe("normal programs", () => {
  it("runs C with input", async () => {
    const r = await run("c", c('int a,b; scanf("%d %d",&a,&b); printf("%d\\n",a+b);'), "2 40");
    expect(r).toMatchObject({ status: "ok", stdout: "42\n", exitCode: 0 });
  });
  it("runs C++", async () => {
    const r = await run("cpp", "#include <iostream>\n#include <vector>\nint main(){std::vector<int> v{1,2,3};int s=0;for(int x:v)s+=x;std::cout<<s<<std::endl;}");
    expect(r).toMatchObject({ status: "ok", stdout: "6\n" });
  });
  it("runs Python with input", async () => {
    expect(await run("python", "print(int(input())*2)", "21\n")).toMatchObject({ status: "ok", stdout: "42\n" });
  });
});

describe("mistakes are reported clearly", () => {
  it("gives the line of a compile error", async () => {
    const r = await run("c", "#include <stdio.h>\nint main(void) {\n  int x = 5\n  return x;\n}");
    expect(r.status).toBe("compile_error");
    expect(r.diagnostics[0]).toMatchObject({ severity: "error", line: 3 });
  });
  it("reports a missing function from the linker", async () => {
    const r = await run("c", "int helper(void);\nint main(void){ return helper(); }");
    expect(r.diagnostics.some((d) => d.message.includes("undefined reference to 'helper'"))).toBe(true);
  });
  it("catches an array overrun and keeps earlier output", async () => {
    const r = await run("c", c('int a[3]={1,2,3}; printf("before"); int i=3; printf("%d",a[i]);'));
    expect(r.status).toBe("runtime_error");
    expect(r.stdout).toContain("before");
    expect(r.stderr).toMatch(/line 6|main\.c:6/);
  });
  it("reports a Python error", async () => {
    expect((await run("python", "print(1/0)")).stderr).toContain("ZeroDivisionError");
  });
});

describe("hostile programs end cleanly", () => {
  const loop: Record<Language, string> = { c: c("while(1){}"), cpp: "int main(){volatile int x=0;while(1)x=x+1;}", python: "while True: pass", bash: "while true; do :; done", rust: "fn main() { let mut x: u64 = 0; loop { x = x.wrapping_add(1); std::hint::black_box(x); } }" };
  const flood: Record<Language, string> = {
    c: c('while(1) puts("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");'),
    cpp: '#include <iostream>\nint main(){while(1)std::cout<<"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\\n";}',
    python: "while True: print('a'*100)", bash: "yes aaaaaaaaaaaaaaaaaaaaaaaa",
    rust: 'fn main() { loop { println!("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"); } }',
  };
  const hog: Record<Language, string> = {
    c: c("while(1){char*p=malloc(1<<20); if(!p) return 1; memset(p,1,1<<20);}"),
    cpp: "#include <vector>\nint main(){std::vector<char> v; while(1) v.insert(v.end(), 1<<20, 'x');}",
    python: "x=[]\nwhile True: x.append(bytearray(1<<20))", rust: "fn main() { let mut v: Vec<Vec<u8>> = Vec::new(); loop { v.push(vec![1u8; 1 << 20]); } }", bash: "x=$(head -c 400000000 /dev/zero | tr '\\0' a)",
  };
  const home: Record<Language, string> = {
    c: c('printf("%d %d", access("/home",F_OK), access("/etc/passwd",F_OK));'),
    cpp: '#include <iostream>\n#include <unistd.h>\nint main(){std::cout<<access("/home",F_OK)<<" "<<access("/etc/passwd",F_OK);}',
    python: "import os\nprint(*[-1 if not os.path.exists(p) else 0 for p in ('/home','/etc/passwd')], end='')",
    rust: 'fn main() { let f = |p: &str| if std::path::Path::new(p).exists() { 0 } else { -1 }; print!("{} {}", f("/home"), f("/etc/passwd")); }',
    // The practice folder is the only thing in /home.
    bash: '[[ $(ls -A /home) == student ]] && printf -- -1; [[ $(cut -d: -f1 /etc/passwd) == student ]] && printf " -1"',
  };
  const netC = (inc: string) => `${inc}#include <arpa/inet.h>\n#include <sys/socket.h>\n#include <stdio.h>\nint main(){int s=socket(AF_INET,SOCK_STREAM,0);struct sockaddr_in a={};a.sin_family=AF_INET;a.sin_port=htons(53);inet_pton(AF_INET,"1.1.1.1",&a.sin_addr);printf("%d",connect(s,(struct sockaddr*)&a,sizeof a));}`;
  const net: Record<Language, string> = {
    c: netC(""), cpp: netC(""),
    python: "import socket\ntry:\n  socket.create_connection(('1.1.1.1',53),2); print(0,end='')\nexcept OSError: print(-1,end='')",
    bash: '(exec 3<>/dev/tcp/1.1.1.1/53) 2>/dev/null && printf 0 || printf -- -1',
    rust: 'fn main() { print!("{}", if std::net::TcpStream::connect("1.1.1.1:53").is_ok() { 0 } else { -1 }); }',
  };
  for (const l of LANGUAGES) {
    it(`${l}: infinite loop`, async () => expect((await run(l, loop[l])).status).toBe("timeout"));
    it(`${l}: endless output`, async () => {
      const r = await run(l, flood[l]);
      expect(r.status).toBe("output_limit");
      expect(r.stdout.length).toBeLessThanOrEqual(64 * 1024);
    });
    it(`${l}: memory hog`, async () => expect((await run(l, hog[l])).status).toBe("memory_limit"));
    it(`${l}: cannot see private files`, async () => expect((await run(l, home[l])).stdout).toBe("-1 -1"));
    it(`${l}: cannot use the network`, async () => expect((await run(l, net[l])).stdout).toBe("-1"));
  }
  it("fork bombs are contained", async () => {
    const started = Date.now();
    for (const [l, code] of [["c", c("while(1) fork();")], ["cpp", "#include <unistd.h>\nint main(){while(1) fork();}"], ["python", "import os\nwhile True:\n  try: os.fork()\n  except OSError: pass"], ["bash", "f() { f | f & }; f; while true; do f; done"]] as const) {
      expect(["timeout", "runtime_error", "memory_limit", "output_limit"]).toContain((await run(l, code)).status);
    }
    expect(Date.now() - started).toBeLessThan(25_000);
    expect((await run("c", c('puts("alive");'))).stdout).toBe("alive\n");
  });
  it("the compiler cannot be used to read private files", async () => {
    const r = await run("c", '#include "/etc/passwd"\nint main(void){return 0;}');
    expect(JSON.stringify(r)).not.toContain("root:");
  });
});
