#include <stdio.h>

int at_least_zero(int x) {
    return x > 0 ? x : 0;
}

int read_amount(void) {
    int amount = 0;
    if (scanf("%d", &amount) != 1) {
        return 0;
    }
    return amount;
}

int main(void) {
    int n = 0;
    int total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        total = total + at_least_zero(read_amount());
    }
    printf("Total: %d\n", total);
    return 0;
}
