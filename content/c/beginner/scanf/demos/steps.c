#include <stdio.h>

int main(void) {
    int amount = 0;
    int fee = 2;

    printf("How much do you want?\n");
    scanf("%d", &amount);
    amount = amount + fee;
    printf("We take %d from your account\n", amount);
    return 0;
}
