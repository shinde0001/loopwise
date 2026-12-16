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
        if (amount > 0 && amount <= balance) {
            balance = balance - amount;
            printf("Child: balance is now %d\n", balance);
            _exit(0);
        }
        printf("Child: refused\n");
        _exit(1);
    }
    int status;
    waitpid(child, &status, 0);
    printf("Parent: balance is still %d\n", balance);
    if (WEXITSTATUS(status) == 0) {
        printf("Result: paid\n");
    } else {
        printf("Result: refused\n");
    }
    return 0;
}
