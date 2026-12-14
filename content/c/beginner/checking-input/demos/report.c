#include <stdio.h>

int main(void) {
    int amount = 0;
    int account = 0;
    int result = 0;

    result = scanf("%d %d", &amount, &account);
    printf("Result: %d\n", result);
    printf("Amount %d, account %d\n", amount, account);
    return 0;
}
