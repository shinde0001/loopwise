#include <limits.h>
#include <stdio.h>

int add_money(int balance, int deposit, int *result) {
    if (deposit > 0 && balance > INT_MAX - deposit) {
        return 0;
    }
    if (deposit < 0 && balance < INT_MIN - deposit) {
        return 0;
    }
    *result = balance + deposit;
    return 1;
}

void try_add(int balance, int deposit) {
    int result;
    if (add_money(balance, deposit, &result)) {
        printf("ok %d\n", result);
    } else {
        printf("refused\n");
    }
}

int main(void) {
    try_add(2147483000, 600);
    try_add(100, -250);
    try_add(INT_MAX, 1);
    try_add(INT_MIN, -1);
    return 0;
}
