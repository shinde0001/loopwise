#include <stdio.h>

int main(void) {
    int balance = 300;
    int amount = 450;
    int fee = amount >= 100 ? 0 : 2;
    int paid = amount <= balance ? amount : balance;

    printf("Fee: %d\n", fee);
    printf("Paid: %d\n", paid);
    printf("All paid, Y or N: %c\n", paid == amount ? 'Y' : 'N');
    return 0;
}
