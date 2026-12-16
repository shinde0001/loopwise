#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    for (int branch = 1; branch <= 3; branch++) {
        pid_t child = fork();
        if (child == 0) {
            _exit(branch * 10);
        }
    }
    int status;
    while (wait(&status) > 0) {
        printf("a child returned something\n");
    }
    return 0;
}
