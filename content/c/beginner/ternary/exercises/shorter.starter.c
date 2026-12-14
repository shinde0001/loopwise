#include <stdio.h>

int main(void) {
    int amount = 0;
    int fee = 0;
    scanf("%d", &amount);

    if (amount < 50) {
        fee = 3;
    } else {
        fee = 1;
    }

    printf("Fee: %d\n", fee);
    return 0;
}
