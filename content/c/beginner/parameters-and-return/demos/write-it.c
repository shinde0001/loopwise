#include <stdio.h>

int total_with_fee(int amount) {
    return amount + 1;
}

int main(void) {
    printf("%d\n", total_with_fee(50));
    printf("%d\n", total_with_fee(200));
    return 0;
}
