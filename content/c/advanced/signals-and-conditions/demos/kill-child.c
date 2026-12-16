#include <signal.h>
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t child = fork();
    if (child == 0) {
        pause();
        _exit(0);
    }
    kill(child, SIGTERM);
    int status;
    waitpid(child, &status, 0);
    if (WIFSIGNALED(status)) {
        printf("child was ended by signal %d\n", WTERMSIG(status));
    } else {
        printf("child ended by itself\n");
    }
    return 0;
}
