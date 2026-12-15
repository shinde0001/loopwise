#include <stdio.h>

int main(void) {
    int balance = 240;
    const int *p = &balance;

    *p = 0;
    printf("%d\n", balance);
    return 0;
}
