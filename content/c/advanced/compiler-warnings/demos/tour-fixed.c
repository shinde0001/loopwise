#include <stdio.h>
#include <stddef.h>

static int fee_for(int amount) {
    return amount / 20;
}

int main(void) {
    size_t count = 3;
    int i = -1;
    long total = 5000000000L;
    if (i < 0 || (size_t)i < count) {
        printf("below\n");
    }
    printf("total %ld\n", total);
    printf("fee %d\n", fee_for(300));
    int mask = 5;
    printf("%d\n", mask);
    return 0;
}
