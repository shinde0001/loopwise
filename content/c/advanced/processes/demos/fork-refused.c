#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int gate[2];
    pipe(gate);
    int started = 0;
    int refused = 0;
    for (int i = 0; i < 40; i++) {
        pid_t p = fork();
        if (p < 0) {
            refused = 1;
            break;
        }
        if (p == 0) {
            close(gate[1]);
            char c;
            read(gate[0], &c, 1);
            _exit(0);
        }
        started++;
    }
    close(gate[1]);
    while (wait(NULL) > 0) {
    }
    printf("fork was refused at some point: %d\n", refused);
    printf("at least ten children started: %d\n", started >= 10);
    return 0;
}
