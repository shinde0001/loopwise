import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";
import { averageEnd, collect, COUNTERS, cutInto, DOOR0, encode, finish, naive, queued, REPORTS, REPLIES, schedule, sizesFor, step, verdict, type Call, type Door } from "@/components/lesson/networking";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });
const play = (calls: Call[]) => calls.reduce<{ door: Door; say: string; kind: string }>((a, c) => ({ ...step(a.door, c), }), { door: DOOR0, say: "", kind: "" });

describe("SocketLab model", () => {
  it("follows the order of the calls", () => {
    const r = play(["socket", "bind", "listen", "connect", "accept"]);
    expect(r.door.served).toBe(1);
    expect(r.door.waiting).toBe(0);
  });
  it("accept waits when nobody has connected", () => {
    expect(play(["socket", "bind", "listen", "accept"]).kind).toBe("wait");
  });
  it("messages match what Linux really says (real C run)", async () => {
    const r = await run(`#include <stdio.h>
#include <string.h>
#include <errno.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>
int main(void) {
    struct sockaddr_in a = {0};
    a.sin_family = AF_INET;
    a.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    int r;
    errno = 0; r = bind(-1, (struct sockaddr *)&a, sizeof a); printf("bind %d %s\\n", r, strerror(errno));
    int s = socket(AF_INET, SOCK_STREAM, 0);
    errno = 0; r = accept(s, NULL, NULL); printf("accept %d %s\\n", r, strerror(errno));
    bind(s, (struct sockaddr *)&a, sizeof a);
    int c = socket(AF_INET, SOCK_STREAM, 0);
    socklen_t l = sizeof a;
    getsockname(s, (struct sockaddr *)&a, &l);
    errno = 0; r = connect(c, (struct sockaddr *)&a, sizeof a); printf("connect %d %s\\n", r, strerror(errno));
    errno = 0; r = bind(s, (struct sockaddr *)&a, sizeof a); printf("rebind %d %s\\n", r, strerror(errno));
    r = listen(s, 3); printf("listen %d\\n", r);
    int d = socket(AF_INET, SOCK_STREAM, 0);
    printf("connect %d\\n", connect(d, (struct sockaddr *)&a, sizeof a));
    printf("accept %d\\n", accept(s, NULL, NULL) > 0);
    int u = socket(AF_INET, SOCK_STREAM, 0);
    errno = 0; r = listen(u, 3); printf("listen unbound %d\\n", r);
    return 0;
}`);
    expect(r.stdout).toBe("bind -1 Bad file descriptor\naccept -1 Invalid argument\nconnect -1 Connection refused\nrebind -1 Invalid argument\nlisten 0\nconnect 0\naccept 1\nlisten unbound 0\n");
    expect(step(DOOR0, "bind").say).toContain("Bad file descriptor");
    expect(play(["socket", "accept"]).say).toContain("Invalid argument");
    expect(play(["socket", "bind", "connect"]).say).toContain("Connection refused");
    expect(play(["socket", "bind", "bind"]).say).toContain("Invalid argument");
    expect(play(["socket", "listen"]).door.listening).toBe(true);
  });
});

describe("FrameLab model", () => {
  it("collects the same messages from every cut, in both framings", () => {
    for (const mode of ["line", "length"] as const) {
      const stream = encode(REPLIES, mode);
      for (let c = 0; c < 5; c++) {
        const chunks = cutInto(stream, sizesFor(c, mode));
        expect(chunks.join("")).toBe(stream);
        expect(collect(chunks, mode)).toEqual({ messages: [...REPLIES], rest: "" });
      }
    }
  });
  it("keeps an unfinished message in rest", () => {
    expect(collect(["OK 2"], "line")).toEqual({ messages: [], rest: "OK 2" });
    expect(collect(["06OK 24", "006OK"], "length")).toEqual({ messages: ["OK 240"], rest: "06OK" });
  });
  it("tells luck from glued from split", () => {
    expect(verdict(cutInto(encode(REPLIES, "line"), sizesFor(0, "line")), "line")).toBe("glued");
    expect(verdict(cutInto(encode(REPLIES, "line"), sizesFor(1, "line")), "line")).toBe("luck");
    expect(verdict(cutInto(encode(REPLIES, "length"), sizesFor(1, "length")), "length")).toBe("luck");
    expect(verdict(cutInto(encode(REPLIES, "line"), sizesFor(3, "line")), "line")).toBe("split");
    expect(naive(["OK 240\n"], "line")).toEqual(["OK 240"]);
  });
});

describe("ServeLab model", () => {
  it("serves one at a time", () => {
    const p = schedule(COUNTERS, "one", 1);
    expect(p.map(finish)).toEqual([6, 9, 15, 21]);
    expect(queued(p[3])).toBe(13);
  });
  it("gives every client a thread, then nobody queues", () => {
    const p = schedule(COUNTERS, "threads", 4);
    expect(p.every((s) => queued(s) === 0)).toBe(true);
    expect(p.map(finish)).toEqual([6, 3, 7, 8]);
  });
  it("a limit makes clients wait", () => {
    const p = schedule(COUNTERS, "threads", 2);
    expect(queued(p[2])).toBeGreaterThan(0);
    expect(averageEnd(COUNTERS, p)).toBeGreaterThan(averageEnd(COUNTERS, schedule(COUNTERS, "threads", 4)));
  });
  it("poll overlaps the waiting, but not the computing", () => {
    expect(averageEnd(COUNTERS, schedule(COUNTERS, "poll", 1))).toBe(averageEnd(COUNTERS, schedule(COUNTERS, "threads", 4)));
    expect(averageEnd(REPORTS, schedule(REPORTS, "poll", 1))).toBe(averageEnd(REPORTS, schedule(REPORTS, "one", 1)));
    expect(averageEnd(REPORTS, schedule(REPORTS, "threads", 4))).toBeLessThan(averageEnd(REPORTS, schedule(REPORTS, "one", 1)));
  });
});
