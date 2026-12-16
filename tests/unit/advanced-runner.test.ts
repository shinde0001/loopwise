import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });
const HEAD = "#include <stdio.h>\n#include <unistd.h>\n#include <sys/wait.h>\n";
const NET = "#include <string.h>\n#include <pthread.h>\n#include <arpa/inet.h>\n#include <sys/socket.h>\n";

describe("C Advanced runner features", () => {
  it("fork and wait", async () => {
    const r = await run(`${HEAD}int main(void){pid_t p=fork();if(p==0)_exit(7);int st;wait(&st);printf("%d\\n",WEXITSTATUS(st));return 0;}`);
    expect(r.stdout).toBe("7\n");
  });
  it("pipe between parent and child", async () => {
    const r = await run(`${HEAD}int main(void){int f[2];pipe(f);if(fork()==0){write(f[1],"hi",3);_exit(0);}char b[8];read(f[0],b,8);wait(NULL);printf("%s\\n",b);return 0;}`);
    expect(r.stdout).toBe("hi\n");
  });
  it("several threads with a mutex, linked with -pthread", async () => {
    const r = await run(`#include <stdio.h>\n#include <pthread.h>
static int n;static pthread_mutex_t m=PTHREAD_MUTEX_INITIALIZER;
static void *f(void *a){(void)a;pthread_mutex_lock(&m);n++;pthread_mutex_unlock(&m);return NULL;}
int main(void){pthread_t t[16];for(int i=0;i<16;i++)pthread_create(&t[i],NULL,f,NULL);for(int i=0;i<16;i++)pthread_join(t[i],NULL);printf("%d\\n",n);return 0;}`);
    expect(r.stdout).toBe("16\n");
  });
  it("allows about twenty tasks at once and then refuses cleanly", async () => {
    const r = await run(`${HEAD}int main(void){int n=0;for(int i=0;i<40;i++){pid_t p=fork();if(p<0)break;if(p==0){sleep(1);_exit(0);}n++;}while(wait(NULL)>0);printf("%d\\n",n>=15&&n<40);return 0;}`);
    expect(r.stdout).toBe("1\n");
  });
  it("socketpair", async () => {
    const r = await run(`${HEAD}#include <sys/socket.h>\nint main(void){int s[2];socketpair(AF_UNIX,SOCK_STREAM,0,s);write(s[0],"yo",3);char b[8];read(s[1],b,8);printf("%s\\n",b);return 0;}`);
    expect(r.stdout).toBe("yo\n");
  });
  it("TCP on 127.0.0.1: server thread and client in one program", async () => {
    const r = await run(`#include <stdio.h>\n#include <unistd.h>\n${NET}static int ls;
static void *srv(void *a){(void)a;int c=accept(ls,NULL,NULL);char b[16]={0};read(c,b,15);write(c,"pong",5);close(c);return NULL;}
int main(void){ls=socket(AF_INET,SOCK_STREAM,0);struct sockaddr_in a;memset(&a,0,sizeof a);a.sin_family=AF_INET;a.sin_addr.s_addr=htonl(INADDR_LOOPBACK);
if(bind(ls,(struct sockaddr*)&a,sizeof a)){perror("bind");return 1;}listen(ls,1);socklen_t l=sizeof a;getsockname(ls,(struct sockaddr*)&a,&l);
pthread_t t;pthread_create(&t,NULL,srv,NULL);int c=socket(AF_INET,SOCK_STREAM,0);
if(connect(c,(struct sockaddr*)&a,sizeof a)){perror("connect");return 1;}write(c,"ping",5);char b[16]={0};read(c,b,15);pthread_join(t,NULL);printf("%s\\n",b);return 0;}`);
    expect(r.stdout).toBe("pong\n");
  });
  it("cannot reach the outside", async () => {
    const r = await run(`#include <stdio.h>\n${NET}int main(void){int c=socket(AF_INET,SOCK_STREAM,0);struct sockaddr_in a;memset(&a,0,sizeof a);a.sin_family=AF_INET;a.sin_port=htons(80);inet_pton(AF_INET,"1.1.1.1",&a.sin_addr);
printf("%d\\n",connect(c,(struct sockaddr*)&a,sizeof a));return 0;}`);
    expect(r.stdout).toBe("-1\n");
  });
  it("SQLite in memory and in a file under /work", async () => {
    const r = await run(`#include <stdio.h>\n#include <sqlite3.h>
static int cb(void *u,int n,char **v,char **k){(void)u;(void)k;(void)n;printf("%s\\n",v[0]);return 0;}
int main(void){for(int w=0;w<2;w++){sqlite3 *db;if(sqlite3_open(w?"/work/t.db":":memory:",&db))return 1;
sqlite3_exec(db,"create table t(a int);insert into t values(1),(2);select sum(a) from t;",cb,NULL,NULL);sqlite3_close(db);}return 0;}`);
    expect(r.stdout).toBe("3\n3\n");
  });
  it("links sqlite3 only when the text includes sqlite3.h", async () => {
    const r = await run(`#include <stdio.h>\nint main(void){printf("ok\\n");return 0;}`);
    expect(r.stdout).toBe("ok\n");
  });
});
