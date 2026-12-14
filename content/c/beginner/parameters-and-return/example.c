#include <stdio.h>

int fee_for(int amount) {
    if (amount <= 0) {
        return 0;
    }
    return 1 + amount / 100;
}

void show_receipt(int amount, int fee) {
    printf("Paid out: %4d\n", amount);
    printf("Fee:      %4d\n", fee);
    printf("Total:    %4d\n", amount + fee);
}

int main(void) {
    int amount = 250;
    int fee = 0;

    fee = fee_for(amount);
    show_receipt(amount, fee);
    return 0;
}
