#include <stdio.h>

int main(void) {
    int balance = 240;
    int limit = 500;
    int *const p = &balance;

    *p = 190;
    p = &limit;
    printf("%d\n", *p);
    return 0;
}
