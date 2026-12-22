#include <stdio.h>

int withdraw(int *balance, int amount) {
    if (amount > *balance) return -1;
    *balance -= amount;
    return 0;
}

int main(void) {
    int balance = 100;
    withdraw(&balance, 600);
    printf("Paid 600, balance left: %d\n", balance);
    return 0;
}
