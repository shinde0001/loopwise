#include <stdio.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    static char buffer[1024];
    setvbuf(stdout, buffer, _IOFBF, sizeof buffer);
    printf("tick");
    fflush(stdout);
    pid_t p = fork();
    if (p == 0) {
        exit(0);
    }
    wait(NULL);
    printf("\n");
    return 0;
}
