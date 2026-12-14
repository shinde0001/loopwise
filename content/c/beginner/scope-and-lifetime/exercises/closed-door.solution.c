#include <stdio.h>

void show_receipt(int amount, int fee) {
    printf("Paid out: %d\n", amount);
    printf("Fee: %d\n", fee);
}

int main(void) {
    int amount = 0;
    int fee = 2;

    scanf("%d", &amount);
    show_receipt(amount, fee);
    return 0;
}
