#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    for (int i = 0; i < 3; i++) {
        fork();
    }
    printf("x");
    while (wait(NULL) > 0) {
    }
    return 0;
}
