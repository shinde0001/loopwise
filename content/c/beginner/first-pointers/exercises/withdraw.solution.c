#include <stdio.h>

// Takes amount out of the account, if this is allowed.
// Returns 1 if it worked, and 0 if not.
int withdraw(int *balance, int amount) {
    if (amount <= 0 || amount > *balance) {
        return 0;
    }
    *balance = *balance - amount;
    return 1;
}

int main(void) {
    int balance = 0;
    int amount = 0;

    scanf("%d", &balance);
    while (scanf("%d", &amount) == 1) {
        if (withdraw(&balance, amount)) {
            printf("Paid %d\n", amount);
        } else {
            printf("Refused %d\n", amount);
        }
    }
    printf("Balance: %d\n", balance);
    return 0;
}
