#include <stdio.h>

int main(void) {
    int amount = 0;
    scanf("%d", &amount);

    if (amount >= 10 && amount <= 500) {
        printf("Allowed\n");
    } else {
        printf("Refused\n");
    }
    return 0;
}
