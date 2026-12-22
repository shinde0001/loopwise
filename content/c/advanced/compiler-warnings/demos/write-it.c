#include <stdio.h>
#include <stddef.h>

static int fee_for(int amount, int branch) {
    int rate = 20;
    return amount / 20;
}

int main(void) {
    size_t limit = 3;
    int used = 2;
    if (used < limit) {
        printf("room left\n");
    }
    printf("fee %d\n", fee_for(300, 1));
    return 0;
}
