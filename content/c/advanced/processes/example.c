#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int balance = 100;
    pid_t child = fork();
    if (child < 0) {
        perror("fork");
        return 1;
    }
    if (child == 0) {
        balance = balance + 50;
        printf("child sees %d\n", balance);
        _exit(3);
    }
    int status;
    waitpid(child, &status, 0);
    printf("parent sees %d\n", balance);
    printf("child said %d\n", WEXITSTATUS(status));
    return 0;
}
