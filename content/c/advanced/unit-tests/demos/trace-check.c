#include <stdio.h>

int fee_for(int amount) {
    if (amount < 100) {
        return 2;
    }
    return amount / 20;
}

void check_int(int expected, int actual) {
    if (expected != actual) {
        printf("FAIL: expected %d, got %d\n", expected, actual);
    } else {
        printf("ok\n");
    }
}

int main(void) {
    check_int(2, fee_for(50));
    check_int(2, fee_for(100));
    return 0;
}
