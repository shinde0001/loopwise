#include <stdio.h>

int small_fee(int amount) {
    return amount / 100;
}

int large_fee(int amount) {
    return amount / 50;
}

int capped_fee(int amount) {
    int fee = amount / 100;
    return fee > 5 ? 5 : fee;
}

int main(void) {
    int type = 0;
    int amount = 0;

    scanf("%d %d", &type, &amount);
    int (*fee)(int) = NULL;

    if (type == 1) {
        fee = small_fee;
    } else if (type == 2) {
        fee = large_fee;
    } else if (type == 3) {
        fee = capped_fee;
    }
    if (fee == NULL) {
        printf("Unknown fee type\n");
        return 0;
    }
    printf("Fee: %d\n", fee(amount));
    return 0;
}
