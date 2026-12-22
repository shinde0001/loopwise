#include <stdio.h>

typedef struct {
    int balance;
} Account;

int account_withdraw(Account *a, int amount) {
    if (amount > a->balance) {
        return -1;
    }
    a->balance -= amount;
    return 0;
}

int main(void) {
    Account acc = {200};
    if (account_withdraw(&acc, 500) != 0) {
        printf("refused\n");
    }
    acc.balance -= 500;
    printf("balance: %d\n", acc.balance);
    return 0;
}
