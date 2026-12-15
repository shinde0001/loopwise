#include <stdio.h>

#define AT_LEAST_ZERO(x) ((x) > 0 ? (x) : 0)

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
        total = total + AT_LEAST_ZERO(read_amount());
    }
    printf("Total: %d\n", total);
    return 0;
}
