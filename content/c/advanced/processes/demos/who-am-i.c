#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    pid_t p = fork();
    if (p == 0) {
        printf("child: fork gave me 0\n");
        _exit(0);
    }
    wait(NULL);
    printf("parent: fork gave me a number above 0: %d\n", p > 0);
    return 0;
}
