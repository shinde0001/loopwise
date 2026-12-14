#include <stdio.h>

int main(void) {
    int balance = 240;
    int limit = 500;

    printf("Same: %d\n", balance = limit);
    printf("Balance: %d\n", balance);
    return 0;
}
