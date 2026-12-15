#include <stdio.h>

int main(void) {
    int balance = 240;
    const int *view = &balance;

    balance = balance - 50;
    printf("%d\n", *view);
    return 0;
}
