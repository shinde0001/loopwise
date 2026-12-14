#include <stdio.h>

void show_receipt(void) {
    printf("Paid out: %d\n", amount);
    printf("Fee: %d\n", fee);
}

int main(void) {
    int amount = 0;
    int fee = 2;

    scanf("%d", &amount);
    show_receipt();
    return 0;
}
