#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) {
        return 1;
    }
    int amounts[10];
    pid_t pids[10];
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &amounts[i]) != 1) {
            return 1;
        }
    }
    for (int i = 0; i < n; i++) {
        pids[i] = fork();
        if (pids[i] < 0) {
            perror("fork");
            return 1;
        }
        if (pids[i] == 0) {
            if (amounts[i] >= 1 && amounts[i] <= 500) {
                _exit(0);
            }
            _exit(1);
        }
    }
    for (int i = 0; i < n; i++) {
        int status;
        waitpid(pids[i], &status, 0);
        printf("Amount %d: %s\n", amounts[i], WEXITSTATUS(status) == 0 ? "ok" : "refused");
    }
    return 0;
}
