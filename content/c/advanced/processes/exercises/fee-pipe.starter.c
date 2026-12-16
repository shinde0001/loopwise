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
    /* TODO 1: make a pipe.
       TODO 2: start one child for each amount. A child sends its fee
               (the amount divided by 100) into the pipe and leaves.
       TODO 3: the parent closes the end it does not use, reads n fees, adds them up,
               and waits for the children. */
    int total = 0;
    printf("Total fees: %d\n", total);
    return 0;
}
