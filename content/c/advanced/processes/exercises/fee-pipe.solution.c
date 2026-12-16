#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 8) {
        return 1;
    }
    int amounts[8];
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &amounts[i]) != 1) {
            return 1;
        }
    }
    int fd[2];
    if (pipe(fd) != 0) {
        perror("pipe");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        pid_t child = fork();
        if (child < 0) {
            perror("fork");
            return 1;
        }
        if (child == 0) {
            int fee = amounts[i] / 100;
            if (write(fd[1], &fee, sizeof fee) != (ssize_t)sizeof fee) {
                _exit(1);
            }
            _exit(0);
        }
    }
    close(fd[1]);
    int total = 0;
    for (int i = 0; i < n; i++) {
        int fee;
        if (read(fd[0], &fee, sizeof fee) == (ssize_t)sizeof fee) {
            total = total + fee;
        }
    }
    while (wait(NULL) > 0) {
    }
    printf("Total fees: %d\n", total);
    return 0;
}
