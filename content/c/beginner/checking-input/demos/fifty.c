#include <stdio.h>

int main(void) {
    int amount = 0;
    int account = 0;

    printf("How much do you want?\n");
    scanf("%d", &amount);
    printf("From which account?\n");
    scanf("%d", &account);
    printf("Here you are: %d from account %d\n", amount, account);
    return 0;
}
