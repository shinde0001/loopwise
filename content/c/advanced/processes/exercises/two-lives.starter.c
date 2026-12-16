#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int balance;
    int amount;
    if (scanf("%d %d", &balance, &amount) != 2) {
        return 1;
    }
    pid_t child = fork();
    if (child < 0) {
        perror("fork");
        return 1;
    }
    if (child == 0) {
        /* TODO: if the amount is above 0 and not more than the balance,
           take it from the balance (the child's copy), print
           "Child: balance is now ...", and leave with code 0.
           Otherwise print "Child: refused" and leave with code 1. */
        _exit(0);
    }
    int status;
    waitpid(child, &status, 0);
    printf("Parent: balance is still %d\n", balance);
    /* TODO: print "Result: paid" or "Result: refused", using the code of the child. */
    return 0;
}
