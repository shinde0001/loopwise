#include <stdio.h>

void add_bonus(int *balance) {
    *balance = *balance + 5;
}

int main(void) {
    int account = 100;

    add_bonus(&account);
    printf("%d\n", account);
    return 0;
}
