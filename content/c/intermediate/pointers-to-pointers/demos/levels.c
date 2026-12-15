#include <stdio.h>

int main(void) {
    int balance = 240;
    int *p = &balance;
    int **pp = &p;

    printf("%d %d %d\n", balance, *p, **pp);
    **pp = 190;
    printf("%d\n", balance);
    return 0;
}
