#include <stdio.h>

int main(void) {
    int balance = 240;
    int *p = &balance;

    printf("%d\n", *p);
    *p = 190;
    printf("%d\n", balance);
    return 0;
}
