#include <stdio.h>

int main(void) {
    int amount = 0;
    scanf("%d", &amount);

    int fee = amount < 50 ? 3 : 1;

    printf("Fee: %d\n", fee);
    return 0;
}
