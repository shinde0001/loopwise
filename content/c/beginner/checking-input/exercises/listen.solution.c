#include <stdio.h>

int main(void) {
    int amount = 0;
    int result = 0;

    result = scanf("%d", &amount);
    printf("Amount: %d\n", amount);
    printf("Values read: %d\n", result);
    return 0;
}
