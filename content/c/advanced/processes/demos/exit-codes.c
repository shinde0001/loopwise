#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t ok = fork();
    if (ok == 0) {
        _exit(0);
    }
    pid_t bad = fork();
    if (bad == 0) {
        _exit(4);
    }
    int status;
    waitpid(bad, &status, 0);
    if (WIFEXITED(status)) {
        printf("second child ended by itself, code %d\n", WEXITSTATUS(status));
    }
    waitpid(ok, &status, 0);
    printf("first child, code %d\n", WEXITSTATUS(status));
    return 0;
}
