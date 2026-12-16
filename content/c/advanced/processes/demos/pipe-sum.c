#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

#define BRANCHES 3

int main(void) {
    int takings[BRANCHES][4] = {{10, 20, 30, 40}, {5, 5, 5, 5}, {100, 0, 50, 25}};
    int fd[BRANCHES][2];
    for (int b = 0; b < BRANCHES; b++) {
        if (pipe(fd[b]) != 0) {
            perror("pipe");
            return 1;
        }
        pid_t child = fork();
        if (child < 0) {
            perror("fork");
            return 1;
        }
        if (child == 0) {
            int sum = 0;
            for (int i = 0; i < 4; i++) {
                sum = sum + takings[b][i];
            }
            write(fd[b][1], &sum, sizeof sum);
            _exit(0);
        }
    }
    int all = 0;
    for (int b = 0; b < BRANCHES; b++) {
        int sum = 0;
        read(fd[b][0], &sum, sizeof sum);
        printf("branch %d: %d\n", b, sum);
        all = all + sum;
    }
    while (wait(NULL) > 0) {
    }
    printf("all branches: %d\n", all);
    return 0;
}
