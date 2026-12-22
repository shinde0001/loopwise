#include <stdio.h>
#include <stddef.h>

static int fee_for(int amount, int branch) {
    int rate = 20;
    return amount / 20;
}

int main(void) {
    size_t count = 3;
    int i = -1;
    long total = 5000000000L;
    if (i < count) {
        printf("below\n");
    }
    printf("total %d\n", total);
    printf("fee %d\n", fee_for(300, 1));
    int mask = 0b101;
    printf("%d\n", mask);
    return 0;
}
